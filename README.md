# Files and Content for https://robgillen.com

This site was formerly generated via Jekyll and some artifacts remain. 

Currently generated via [Hugo](https://gohugo.io/).


## Development

``` bash
hugo server
```

Theme is Quire: https://github.com/themesdev/hugo-theme-quire
Image Gallery is based on: https://binovarghese.com/blog/2024/11/hugo-image-gallery/

Intentional Directories for Hugo
- archetypes
- assets
  - images
- content
- data
- i18n
- layouts
  - shortcodes
- static
  - images


https://blog.kkkzoz.top/hugo-admonitions/

Consider this: https://miromannino.github.io/Justified-Gallery/



---
cruft....



mymaps.google.com



docker pull jekyll/jekyll


or maybe multipass??
multipass mount . foo:/site

sudo apt install ruby ruby-dev build-essential


with multipass enabled...

# can this be moved to cloud-init?
sudo gem install bundler jekyll
# needs to be done from site root (/site)
bundle


Then, you can develop on the vm using the following

```sh
# connect and port-forward
ssh -L 4000:localhost:4000 ubuntu@myblog.local
cd /site
./serve.sh

# view the site using http://localhost:4000
```



Image Handling

Make thumbnails for images:

```bash
# widthxheight... if you only need one (e.g. width of 201px), just specify 
# that one and it will scale accordingly.
mogrify -format gif -path thumbs -thumbnail 201 *.jpg

# resizing such that our "massive" images aren't quite so massive....
# for context, the images  alone for day 4 were nearly 0.5 GB originally
mogrify -format jpg -quality 75 -path web -resize x2800\> *.jpg
```
