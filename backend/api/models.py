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
