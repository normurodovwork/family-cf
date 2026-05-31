from rest_framework import serializers
from .models import (
    AboutImage, Program, ScheduleSlot, Coach, 
    GalleryImage, SubscriptionTier, ContactApplication, Partner,
    HeroStatistic
)

class AboutImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutImage
        fields = '__all__'

class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = '__all__'

class ProgramSerializer(serializers.ModelSerializer):
    class Meta:
        model = Program
        fields = '__all__'

class ScheduleSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScheduleSlot
        fields = '__all__'
        depth = 1

class CoachSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coach
        fields = '__all__'

class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = '__all__'

class SubscriptionTierSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubscriptionTier
        fields = '__all__'

from .utils import send_telegram_notification

class ContactApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactApplication
        fields = '__all__'
        read_only_fields = ['status']

    def create(self, validated_data):
        instance = super().create(validated_data)
        send_telegram_notification(
            name=instance.name,
            phone=instance.phone,
            program=instance.program,
            slot=instance.slot,
            message=instance.message,
            email=instance.email
        )
        return instance

class HeroStatisticSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroStatistic
        fields = '__all__'
