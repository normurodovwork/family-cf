from rest_framework import viewsets, permissions
from .models import (
    AboutImage, Program, ScheduleSlot, Coach, 
    GalleryImage, SubscriptionTier, ContactApplication, Partner,
    HeroStatistic
)
from .serializers import (
    AboutImageSerializer, ProgramSerializer, ScheduleSlotSerializer,
    CoachSerializer, GalleryImageSerializer, SubscriptionTierSerializer,
    ContactApplicationSerializer, PartnerSerializer, HeroStatisticSerializer
)

class AboutImageViewSet(viewsets.ModelViewSet):
    queryset = AboutImage.objects.all()
    serializer_class = AboutImageSerializer

class PartnerViewSet(viewsets.ModelViewSet):
    queryset = Partner.objects.all()
    serializer_class = PartnerSerializer

class ProgramViewSet(viewsets.ModelViewSet):
    queryset = Program.objects.all()
    serializer_class = ProgramSerializer

class ScheduleSlotViewSet(viewsets.ModelViewSet):
    queryset = ScheduleSlot.objects.all()
    serializer_class = ScheduleSlotSerializer

class CoachViewSet(viewsets.ModelViewSet):
    queryset = Coach.objects.all()
    serializer_class = CoachSerializer

class GalleryImageViewSet(viewsets.ModelViewSet):
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer

class SubscriptionTierViewSet(viewsets.ModelViewSet):
    queryset = SubscriptionTier.objects.all()
    serializer_class = SubscriptionTierSerializer

class ContactApplicationViewSet(viewsets.ModelViewSet):
    queryset = ContactApplication.objects.all()
    serializer_class = ContactApplicationSerializer
    # Allow anyone to post an application
    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticatedOrReadOnly()]

class HeroStatisticViewSet(viewsets.ModelViewSet):
    queryset = HeroStatistic.objects.all()
    serializer_class = HeroStatisticSerializer
