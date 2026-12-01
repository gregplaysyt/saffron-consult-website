from rest_framework import serializers

from .models import Destination, Enquiry, ForumThread, NewsArticle, TeamMember


class DestinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = [
            'id', 'name', 'country', 'nights', 'price', 'region',
            'image_url', 'slug', 'description',
        ]


class NewsArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsArticle
        fields = ['id', 'category', 'title', 'excerpt', 'date', 'read_time', 'author', 'image_url', 'slug', 'body']


class ForumThreadSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForumThread
        fields = [
            'id', 'category', 'title', 'author_name', 'author_initials',
            'replies_count', 'last_activity',
        ]


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ['id', 'name', 'role', 'focus', 'languages', 'initials', 'avatar_url']


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ['id', 'name', 'email', 'destination', 'travellers', 'budget', 'message']
        read_only_fields = ['id']
