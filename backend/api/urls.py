from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AboutImageViewSet, ProgramViewSet, ScheduleSlotViewSet,
    CoachViewSet, GalleryImageViewSet, SubscriptionTierViewSet,
    ContactApplicationViewSet, PartnerViewSet, HeroStatisticViewSet
)

router = DefaultRouter()
router.register(r'about-images', AboutImageViewSet)
router.register(r'partners', PartnerViewSet)
router.register(r'programs', ProgramViewSet)
router.register(r'schedule', ScheduleSlotViewSet)
router.register(r'coaches', CoachViewSet)
router.register(r'gallery', GalleryImageViewSet)
router.register(r'subscriptions', SubscriptionTierViewSet)
router.register(r'applications', ContactApplicationViewSet)
router.register(r'hero-statistics', HeroStatisticViewSet)
urlpatterns = [
    path('', include(router.urls)),
]
