const MozArteController = {
    init: function() {
        this.loadGallery();
        this.setupEvents();
    },

    loadGallery: function() {
        const container = document.getElementById('thumbnail-container');
        if (!container) return;

        MozArteModel.gallery.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img.thumb;
            thumb.className = `h-16 w-16 rounded-md object-cover border-2 cursor-pointer transition-all ${index === 0 ? 'border-amber-400' : 'border-transparent'}`;
            
            thumb.onclick = () => {
                document.getElementById('main-image').src = img.thumb;
                // Reset borders
                Array.from(container.children).forEach(child => child.classList.replace('border-amber-400', 'border-transparent'));
                thumb.classList.replace('border-transparent', 'border-amber-400');
            };
            
            container.appendChild(thumb);
        });
    },

    setupEvents: function() {
        const cta = document.getElementById('main-cta');
        cta.onclick = () => {
            const url = `https://wa.me/${MozArteModel.settings.whatsapp}?text=${encodeURIComponent(MozArteModel.settings.message)}`;
            window.open(url, '_blank');
        };
    }
};