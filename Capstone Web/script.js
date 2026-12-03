const cards = [...document.querySelectorAll('.restaurant-card')];
            const categoryButtons = [...document.querySelectorAll('.category')];
            const categorySelect = document.getElementById('categorySelect');
            const searchForm = document.getElementById('searchForm');
            const locationInput = document.getElementById('locationInput');
            const resultText = document.getElementById('resultText');
            const toast = document.getElementById('toast');
            let activeCategory = 'All';
            let toastTimer;

            function notify(message) {
                toast.textContent = message;
                toast.classList.add('show');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
            }

            function filterRestaurants() {
                const query = locationInput.value.trim().toLowerCase();
                let visible = 0;
                cards.forEach(card => {
                    const categoryMatch = activeCategory === 'All' || card.dataset.category === activeCategory;
                    const nameMatch = !query || card.dataset.name.toLowerCase().includes(query) ||
                        card.querySelector('p').textContent.toLowerCase().includes(query);
                    const show = categoryMatch && nameMatch;
                    card.hidden = !show;
                    if (show) visible++;
                });
                resultText.textContent = visible ? `${visible} restaurant${visible === 1 ? '' : 's'} found` : 'No matching restaurants found';
                document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            function setCategory(category) {
                activeCategory = category;
                categorySelect.value = category;
                categoryButtons.forEach(button => button.classList.toggle('active', button.dataset.category === category));
                filterRestaurants();
            }

            categoryButtons.forEach(button => button.addEventListener('click', () => setCategory(button.dataset.category)));
            categorySelect.addEventListener('change', () => {
                activeCategory = categorySelect.value;
                categoryButtons.forEach(button => button.classList.toggle('active', button.dataset.category === activeCategory));
            });
            searchForm.addEventListener('submit', event => {
                event.preventDefault();
                if (locationInput.value.trim() && !/^[a-zA-Z\s]+$/.test(locationInput.value.trim())) {
                    notify('Searching restaurants for: ' + locationInput.value.trim());
                } else if (locationInput.value.trim()) {
                    notify('Showing matches for “' + locationInput.value.trim() + '”');
                } else {
                    notify('Showing restaurants in all locations');
                }
                filterRestaurants();
            });
            document.getElementById('clearFilters').addEventListener('click', () => {
                activeCategory = 'All'; categorySelect.value = 'All'; locationInput.value = '';
                categoryButtons.forEach(button => button.classList.remove('active'));
                cards.forEach(card => card.hidden = false);
                resultText.textContent = 'Popular picks, selected for you';
            });
            document.getElementById('orderNow').addEventListener('click', () => document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' }));
            document.getElementById('appButton').addEventListener('click', () => document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' }));
            cards.forEach(card => card.addEventListener('click', () => notify(`${card.dataset.name} selected — menu preview coming soon!`)));

            const modal = document.getElementById('authModal');
            document.querySelectorAll('[data-auth]').forEach(button => button.addEventListener('click', () => {
                const action = button.dataset.auth;
                document.getElementById('modalTitle').textContent = action === 'Login' ? 'Welcome back!' : 'Join Foodie';
                document.getElementById('modalDescription').textContent = action === 'Login' ? 'Log in to your demo account.' : 'Create your demo Foodie account.';
                document.getElementById('authSubmit').textContent = action;
                modal.classList.add('open');
            }));
            document.getElementById('modalClose').addEventListener('click', () => modal.classList.remove('open'));
            modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('open'); });
            document.getElementById('authForm').addEventListener('submit', event => {
                event.preventDefault(); modal.classList.remove('open'); event.target.reset();
                notify('This is a front-end demo — authentication is not connected.');
            });
            document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('mainNav').classList.toggle('open'));
            document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => document.getElementById('mainNav').classList.remove('open')));
            document.getElementById('year').textContent = new Date().getFullYear();