import os
import django
from django.core.files import File

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from api.models import (
    Program, ScheduleSlot, Coach, SubscriptionTier, 
    AboutImage, Partner, GalleryImage
)

def populate():
    # Use any available image as a placeholder for everything missing
    base_img = 'media/about/71yh1VUXEeL._AC_UF8941000_QL80_.jpg'
    if not os.path.exists(base_img):
        print("No base image found")
        return

    with open(base_img, 'rb') as f:
        img_file = File(f)

        # 1. Coaches
        for coach in Coach.objects.all():
            if not coach.image:
                coach.image.save('coach_placeholder.jpg', img_file, save=True)
                print(f"Set placeholder for coach {coach.name}")

        # 2. Programs
        for p in Program.objects.all():
            if not p.image:
                p.image.save('prog_placeholder.jpg', img_file, save=True)
                print(f"Set placeholder for program {p.title_ru}")

        # 3. About
        if AboutImage.objects.count() == 0:
            ai = AboutImage.objects.create(order=0)
            ai.image.save('about_placeholder.jpg', img_file, save=True)
            print("Set placeholder for About")

        # 4. Gallery
        if GalleryImage.objects.count() == 0:
            gi = GalleryImage.objects.create()
            gi.image.save('gallery_placeholder.jpg', img_file, save=True)
            print("Set placeholder for Gallery")

if __name__ == '__main__':
    populate()
