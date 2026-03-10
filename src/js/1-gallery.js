import simplelightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';
import { galleryItems } from './gallery-items';

const galleryContainer = document.querySelector('.gallery');
const galleryFragment = document.createDocumentFragment();

galleryItems.forEach(({preview, original, description}) => {
    const galleryItem = document.createElement('li');
    galleryItem.classList.add('gallery-item');
    const galleryLink = document.createElement('a');
    galleryLink.classList.add('gallery-link');
    galleryLink.href = original;
    const galleryImage = document.createElement('img');
    galleryImage.classList.add('gallery-image');
    galleryImage.src = preview;
    galleryImage.alt = description;
    galleryLink.appendChild(galleryImage);
    galleryItem.appendChild(galleryLink);
    galleryFragment.appendChild(galleryItem);
});

galleryContainer.appendChild(galleryFragment);

const lightbox = new simplelightbox('.gallery a', {
    captionsData: 'alt',
    captionDelay: 250,
});