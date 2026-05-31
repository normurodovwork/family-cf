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
    # 1. Coaches
    coach_imgs = ['media/coaches/coach1.jpg', 'media/coaches/coach2.jpg', 'media/coaches/coach3.jpg']
    coaches = Coach.objects.all()
    for i, coach in enumerate(coaches):
        if i < len(coach_imgs) and os.path.exists(coach_imgs[i]):
            with open(coach_imgs[i], 'rb') as f:
                coach.image.save(os.path.basename(coach_imgs[i]), File(f), save=True)
            print(f"Set image for coach {coach.name}")

    # 2. Programs
    for p in Program.objects.all():
        if os.path.exists('media/programs/prog1.jpg'):
            with open('media/programs/prog1.jpg', 'rb') as f:
                p.image.save('prog1.jpg', File(f), save=True)
            print(f"Set image for program {p.title_ru}")

    # 3. About Images
    AboutImage.objects.all().delete()
    about_imgs = [
        'media/about/71yh1VUXEeL._AC_UF8941000_QL80_.jpg',
        'media/about/wallpapersden.com_crossfit-tires-muscle_wxl.jpg',
        'media/about/LisaHepfer_snatch.jpg'
    ]
    for i, img_path in enumerate(about_imgs):
        if os.path.exists(img_path):
            about_img = AboutImage.objects.create(order=i)
            with open(img_path, 'rb') as f:
                about_img.image.save(os.path.basename(img_path), File(f), save=True)
            print(f"Created about image {i}")

    # 4. Gallery
    GalleryImage.objects.all().delete()
    gallery_imgs = ['media/gallery/g1.jpg', 'media/gallery/g2.jpg']
    for i, img_path in enumerate(gallery_imgs):
        if os.path.exists(img_path):
            with open(img_path, 'rb') as f:
                gi = GalleryImage.objects.create()
                gi.image.save(os.path.basename(img_path), File(f), save=True)
            print(f"Added gallery image {i}")

    # 5. Partners
    Partner.objects.all().delete()
    partner_imgs = ['media/partners/react-icon-1.png', 'media/partners/unnamed.png']
    for i, img_path in enumerate(partner_imgs):
        if os.path.exists(img_path):
            name = "Partner " + str(i+1)
            partner = Partner.objects.create(name=name, order=i)
            with open(img_path, 'rb') as f:
                partner.logo.save(os.path.basename(img_path), File(f), save=True)
            print(f"Created partner {name}")

if __name__ == '__main__':
    populate()
