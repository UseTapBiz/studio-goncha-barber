import requests
import os

images = [
    {
        "name": "corte.jpg",
        "url": "https://instagram.fpoa12-1.fna.fbcdn.net/v/t51.82787-15/752325797_18145245679504973_4718923406146200608_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=Mzk0NjIyNTcxMTY2Mzk3ODUwNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMjU4NC5oZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=fxCaRug7Z4sQ7kNvwG8gDJz&_nc_oc=AdqHnbz4q1mVfTFvvcpIJ9padVqALALo1IKJrqgxpDYIRvb9-W8DoP4UoE7QmS331Oo&_nc_zt=23&_nc_ht=instagram.fpoa12-1.fna&_nc_gid=4YiSK3TpkVLoKK2Q3LLUlg&_nc_ss=7b7a8&_nc_ct=RQosPBUIFQIlAgAAAA&oh=00_AQWVNh4hKFA_9nb4WZnbqt_V1U8AfF7nkkhtSvJmfw2VLg&oe=6B139B17"
    },
    {
        "name": "ambiente.jpg",
        "url": "https://instagram.fpoa12-1.fna.fbcdn.net/v/t51.82787-15/857765023_18015778655977261_6402246534256058129_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=NDAxMTcxNjU1OTMwODY4MzkxNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHMuMzAyNC5oZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=gKHYBSMkfOsQ7kNvwG9BFn7&_nc_oc=AdqYFgCYZOVGSOYuOhP_PUF5CUbXyKq02FuVuVyc0QPoWPJBBcc0vSKU0NFBLhg_Vw8&_nc_zt=23&_nc_ht=instagram.fpoa12-1.fna&_nc_gid=x3ymthWwnqF9l6SsBruZZw&_nc_ss=7b7a8&_nc_ct=RQosPBUIFQIlAgAAAA&oh=00_AQXAUxcw8G9_m1VTqBTrliK9hA9ab1Ue57DQa1b5Yh1kxQ&oe=6B13A0B8"
    },
    {
        "name": "fade.jpg",
        "url": "https://instagram.fpoa12-1.fna.fbcdn.net/v/t51.82787-19/742363877_18142145383504973_8566790797329381151_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDI0LmMyIn0&_nc_ht=instagram.fpoa12-1.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gG2BePNNTVcI5B6smBTYwfhmS-peTD-ajbzSCOCZiFv-fjnmtfbE9_y9FgKES3gdJo&_nc_ohc=TlwxR_XhveQQ7kNvwEBGP-H&_nc_gid=1q1juQ-8Al5mg8cMKJxVoA&edm=ALQROFkBAAAA&ccb=7-5&_nc_ct=RQAsPBUCFQIAAAA&oh=00_AQXrPpV3xDcuCcq99te8CZL0SyismhrFrhqJ-h2rR0ql0g&oe=6B13A1FA&_nc_sid=fc8dfb"
    }
]

output_dir = r"C:\Users\chris\OneDrive\Desktop\Landing Pages\sites\studio-goncha-barber\assets\img"

for img in images:
    print(f"Downloading {img['name']}...")
    try:
        response = requests.get(img['url'])
        response.raise_for_status()
        filepath = os.path.join(output_dir, img['name'])
        with open(filepath, 'wb') as f:
            f.write(response.content)
        print(f"  Saved {len(response.content)} bytes to {filepath}")
    except Exception as e:
        print(f"  Error downloading {img['name']}: {e}")

print("All images downloaded!")