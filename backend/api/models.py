from django.conf import settings
from django.db import models


class Destination(models.Model):
    class Region(models.TextChoices):
        EUROPE = 'Europe', 'Europe'
        ASIA = 'Asia', 'Asia'
        AFRICA = 'Africa', 'Africa'
        AMERICAS = 'Americas', 'Americas'
        MIDDLE_EAST = 'Middle East', 'Middle East'

    name = models.CharField(max_length=200)
    country = models.CharField(max_length=200)
    nights = models.CharField(max_length=100)
    price = models.CharField(max_length=100)
    region = models.CharField(max_length=50, choices=Region.choices)
    image_url = models.URLField(blank=True)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class NewsArticle(models.Model):
    category = models.CharField(max_length=100)
    title = models.CharField(max_length=255)
    excerpt = models.TextField()
    date = models.DateField()
    read_time = models.CharField(max_length=50)
    slug = models.SlugField(blank=True)
    body = models.TextField(blank=True)
    author = models.CharField(max_length=200)
    image_url = models.URLField(blank=True)

    def __str__(self):
        return self.title


class ForumThread(models.Model):
    category = models.CharField(max_length=100)
    title = models.CharField(max_length=255)
    author_name = models.CharField(max_length=200)
    author_initials = models.CharField(max_length=10)
    replies_count = models.IntegerField(default=0)
    last_activity = models.CharField(max_length=50)

    def __str__(self):
        return self.title


class TeamMember(models.Model):
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200)
    focus = models.CharField(max_length=255)
    languages = models.CharField(max_length=255)
    initials = models.CharField(max_length=10)
    avatar_url = models.URLField(blank=True)

    def __str__(self):
        return self.name


class Enquiry(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    destination = models.CharField(max_length=255)
    travellers = models.CharField(max_length=100)
    budget = models.CharField(max_length=100)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'Enquiry from {self.name}'

class Retreat(models.Model):
    """A bookable wellness retreat. Nested lists (focus areas, services,
    offered dates) are kept as JSON so they match the existing catalog data."""
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    region = models.CharField(max_length=100)
    duration_nights = models.IntegerField()
    price_per_person = models.IntegerField()
    short_description = models.TextField()
    focus_areas = models.JSONField(default=list, blank=True)
    thumbnail_path = models.URLField(blank=True)
    full_description = models.TextField(blank=True)
    included_services = models.JSONField(default=list, blank=True)
    meal_plan = models.CharField(max_length=255, blank=True)
    accommodation_type = models.CharField(max_length=255, blank=True)
    offered_dates = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.name


class Flight(models.Model):
    """An optional add-on flight for a retreat booking."""
    carrier = models.CharField(max_length=100)
    flight_number = models.CharField(max_length=50)
    departure_airport = models.CharField(max_length=10)
    arrival_airport = models.CharField(max_length=10)
    departure_time = models.CharField(max_length=10)
    arrival_time = models.CharField(max_length=10)
    price_per_person = models.IntegerField()

    def __str__(self):
        return f'{self.carrier} {self.flight_number}'


class Booking(models.Model):
    """A retreat booking. Retreat details are snapshotted at checkout so a
    later catalog change does not rewrite an existing booking. `total` is
    computed server-side, never trusted from the client. `status` moves
    pending -> confirmed when payment succeeds (mocked locally for now)."""
    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        CONFIRMED = 'confirmed', 'Confirmed'

    class ConsultationStatus(models.TextChoices):
        NOT_SUBMITTED = 'not_submitted', 'Not submitted'
        SUBMITTED = 'submitted', 'Submitted'

    reference = models.CharField(max_length=20, unique=True, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='bookings',
    )
    retreat_slug = models.CharField(max_length=200)
    retreat_name = models.CharField(max_length=200)
    check_in = models.DateField()
    party_size = models.IntegerField()
    price_per_person = models.IntegerField()
    flights = models.JSONField(default=list, blank=True)
    total = models.IntegerField()
    contact_name = models.CharField(max_length=200)
    contact_email = models.EmailField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    consultation_status = models.CharField(
        max_length=20,
        choices=ConsultationStatus.choices,
        default=ConsultationStatus.NOT_SUBMITTED,
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.reference} - {self.retreat_name}'


class ConsultationForm(models.Model):
    """A per-traveller wellness questionnaire filled in after booking. One row
    per traveller in the party, all linked to a single booking."""

    class ActivityLevel(models.TextChoices):
        GENTLE = 'gentle', 'Gentle'
        MODERATE = 'moderate', 'Moderate'
        ACTIVE = 'active', 'Active'

    booking = models.ForeignKey(
        Booking,
        on_delete=models.CASCADE,
        related_name='consultation_forms',
    )
    traveler_index = models.IntegerField(default=0)
    dietary_requirements = models.TextField(blank=True)
    activity_level = models.CharField(
        max_length=20, choices=ActivityLevel.choices, default=ActivityLevel.GENTLE,
    )
    preferred_spa_treatments = models.TextField(blank=True)
    medical_notes = models.TextField(blank=True)
    preferred_contact_time = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f'Consultation for {self.booking.reference} (traveller {self.traveler_index})'


class ThreadMessage(models.Model):
    """A single chat message in a booking's conversation with a consultant.
    The thread is the booking; each message is from the customer or a staff
    member (consultant)."""

    class SenderRole(models.TextChoices):
        CUSTOMER = 'customer', 'Customer'
        STAFF = 'staff', 'Staff'

    booking = models.ForeignKey(
        Booking,
        on_delete=models.CASCADE,
        related_name='messages',
    )
    sender_role = models.CharField(
        max_length=20, choices=SenderRole.choices, default=SenderRole.CUSTOMER,
    )
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f'{self.sender_role} in {self.booking.reference}'
