from rest_framework import serializers

from .models import (
    Booking, ConsultationForm, Destination, Enquiry, Flight, ForumThread,
    NewsArticle, Retreat, TeamMember, ThreadMessage,
)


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


# --- Auth ---

from django.contrib.auth import get_user_model

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='first_name', read_only=True)

    class Meta:
        model = User
        fields = ['id', 'email', 'name']


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)

    def validate_email(self, value):
        email = value.strip().lower()
        if User.objects.filter(username=email).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return email

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['name'],
        )


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

class RetreatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Retreat
        fields = [
            'id', 'slug', 'name', 'location', 'region', 'duration_nights',
            'price_per_person', 'short_description', 'focus_areas',
            'thumbnail_path', 'full_description', 'included_services',
            'meal_plan', 'accommodation_type', 'offered_dates',
        ]


class FlightSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flight
        fields = [
            'id', 'carrier', 'flight_number', 'departure_airport',
            'arrival_airport', 'departure_time', 'arrival_time',
            'price_per_person',
        ]


class ConsultationFormSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConsultationForm
        fields = [
            'traveler_index', 'dietary_requirements', 'activity_level',
            'preferred_spa_treatments', 'medical_notes', 'preferred_contact_time',
        ]


class ThreadMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ThreadMessage
        fields = ['id', 'sender_role', 'text', 'created_at']
        read_only_fields = ['id', 'sender_role', 'created_at']


class BookingSerializer(serializers.ModelSerializer):
    consultation_forms = ConsultationFormSerializer(many=True, read_only=True)

    class Meta:
        model = Booking
        fields = [
            'reference', 'retreat_slug', 'retreat_name', 'check_in',
            'party_size', 'price_per_person', 'flights', 'total',
            'contact_name', 'contact_email', 'status', 'consultation_status',
            'consultation_forms', 'created_at',
        ]
        read_only_fields = ['reference', 'total', 'status', 'consultation_status', 'consultation_forms', 'created_at']
