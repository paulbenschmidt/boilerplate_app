import logging

from django.conf import settings
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .aws_s3 import make_avatar_key, create_presigned_put_url

from .serializers import (
    UserPublicSerializer,
    UserPrivateSerializer,
)
from .throttling import (
    UserReadRateThrottle,
)
from .auth_views import send_account_deactivation_notification

logger = logging.getLogger(__name__)

User = get_user_model()

# Permissions

class IsAuthenticatedOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view) -> bool:
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated)


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Only owners can modify; others can read if visible."""

    def has_object_permission(self, request, view, obj) -> bool:
        if request.method in permissions.SAFE_METHODS:
            return True
        return False

# ViewSets

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only access to user profiles. Editing handled via auth-specific flows."""

    queryset = User.objects.filter(is_active=True).order_by("email")
    serializer_class = UserPublicSerializer
    permission_classes = [permissions.IsAuthenticated]
    throttle_classes = [UserReadRateThrottle]

    @action(detail=False, methods=["get", "patch", "delete"], url_path="me")
    def me(self, request, *args, **kwargs):
        """Get, update, or delete current authenticated user's profile."""
        if request.method == "PATCH":
            # Update user profile
            serializer = UserPrivateSerializer(request.user, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        if request.method == "DELETE":
            # Soft delete by setting is_active to False
            user = request.user
            user.is_active = False
            user.deactivated_at = timezone.now()
            user.save()

            logger.info(f"User account deactivated: {user.email} (ID: {user.id})")

            # Send notification about account deactivation
            send_account_deactivation_notification(user)

            response = Response({
                'message': 'Account successfully deleted'
            })

            # Clear httpOnly cookies (must match: key, path, domain, samesite)
            response.delete_cookie(
                'access_token',
                path='/',
                domain=settings.SIMPLE_JWT['COOKIE_DOMAIN'],
                samesite=settings.SIMPLE_JWT['COOKIE_SAMESITE'],
            )
            response.delete_cookie(
                'refresh_token',
                path='/',
                domain=settings.SIMPLE_JWT['COOKIE_DOMAIN'],
                samesite=settings.SIMPLE_JWT['COOKIE_SAMESITE'],
            )

            return response

        # GET request
        serializer = UserPrivateSerializer(request.user)
        return Response(serializer.data)

    @action(detail=False, methods=["post"], url_path="avatar/upload")
    def avatar_upload(self, request):
        """Generate presigned PUT URL for avatar upload."""
        content_type = request.data.get("content_type", "image/jpeg")

        # Validate content type
        allowed_types = ["image/jpeg", "image/png", "image/webp"]
        if content_type not in allowed_types:
            return Response(
                {"error": "Invalid content type. Allowed: jpeg, png, webp"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Generate timestamp for this upload
        timestamp = int(timezone.now().timestamp())

        # Generate S3 key with timestamp
        key = make_avatar_key(str(request.user.id), timestamp)

        # Generate presigned PUT URL
        try:
            upload_url = create_presigned_put_url(key, content_type)
            return Response({"upload_url": upload_url, "key": key, "timestamp": timestamp})
        except Exception as e:
            logger.error(f"Failed to generate avatar upload URL: {e}")
            return Response(
                {"error": "Failed to generate upload URL"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["post"], url_path="avatar/confirm")
    def avatar_confirm(self, request):
        """Confirm avatar upload and update user record."""
        timestamp = request.data.get("timestamp")

        if not timestamp:
            return Response(
                {"error": "Timestamp required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Update user's avatar timestamp to match the uploaded file
        request.user.avatar_updated_at = timezone.datetime.fromtimestamp(int(timestamp), tz=timezone.get_current_timezone())
        request.user.save(update_fields=["avatar_updated_at"])

        # Return updated user data with new avatar URL
        serializer = UserPrivateSerializer(request.user)
        return Response(serializer.data)
