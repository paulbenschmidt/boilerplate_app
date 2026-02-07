from django.contrib.auth import get_user_model
from rest_framework import serializers

from .aws_s3 import create_presigned_get_url, make_avatar_key

User = get_user_model()


class BaseUserSerializer(serializers.ModelSerializer):
    """Base serializer with shared avatar URL logic."""
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = []

    def get_avatar_url(self, obj: User) -> str | None:
        """Generate presigned URL for avatar using timestamp from avatar_updated_at."""
        if not obj.avatar_updated_at:
            return None
        try:
            timestamp = int(obj.avatar_updated_at.timestamp())
            key = make_avatar_key(str(obj.id), timestamp)
            return create_presigned_get_url(key)
        except Exception:
            return None


class UserPublicSerializer(BaseUserSerializer):
    """Serializer for public user data (for user discovery)."""

    class Meta(BaseUserSerializer.Meta):
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "avatar_url",
        ]
        read_only_fields = ["id", "email"]


class UserPrivateSerializer(BaseUserSerializer):
    """Private user info for own profile access."""

    class Meta(BaseUserSerializer.Meta):
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "avatar_url",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at", "email"]


# Alias for backward compatibility
UserSerializer = UserPrivateSerializer
