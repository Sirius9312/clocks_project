class TheWatchSpot {
  countMobileCarousel = 0;
  countTabletDesktopCarousel = 0;

  constructor () {
    this.load();
    this.bindEvents();
  }

  load () {
    document.querySelector('[data-js-count-items-mobile-carousel]').innerText = `0${[...document.querySelectorAll('[data-js-mobile-carousel-item]')].length}`;
    document.querySelector('[data-js-count-items-tablet-desktop-carousel]').innerText = `0${[...document.querySelectorAll('[data-js-tablet-desktop-carousel-item]')].length}`;
  }

  onClicks (e) {
    //OPEN AND CLOSE BURGER MENU

    if (e.target.matches('[data-js-open-burger-menu-button]')) {
      document.querySelector('[data-js-html]').classList.toggle('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.toggle('page__menu--open');
    }

    //CLOSE BURGER MENU AFTER CHOISE LINK

    if (e.target.matches('[data-js-burger-menu-link]')) {
      document.querySelector('[data-js-html]').classList.remove('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.remove('page__menu--open');
    }

    //HEADER CAROUSEL (MOBILE)

    if (e.target.closest('[data-js-mobile-carousel]') && e.target.closest('[data-js-mobile-carousel-prev-button]')) {
      let mobileCarouselContainer = e.target.closest('[data-js-mobile-carousel]');
      let itemsInCarousel = [...mobileCarouselContainer.querySelectorAll('[data-js-mobile-carousel-item]')];
      let carouselFrame = mobileCarouselContainer.querySelector('[data-js-mobile-carousel-window]');
      
      if (this.countMobileCarousel === 0) return;

      this.countMobileCarousel++;

      mobileCarouselContainer.querySelector('[data-js-pages-mobile-carousel]').innerText = `0${Math.abs(this.countMobileCarousel - 1)}`;

      this.#movingCarousel(itemsInCarousel, carouselFrame.offsetWidth, this.countMobileCarousel);
    }

    if (e.target.closest('[data-js-mobile-carousel]') && e.target.closest('[data-js-mobile-carousel-next-button]')) {
      let mobileCarouselContainer = e.target.closest('[data-js-mobile-carousel]');
      let itemsInCarousel = [...mobileCarouselContainer.querySelectorAll('[data-js-mobile-carousel-item]')];
      let carouselFrame = mobileCarouselContainer.querySelector('[data-js-mobile-carousel-window]');

      if (this.countMobileCarousel === 0 - (itemsInCarousel.length - 1)) return;

      this.countMobileCarousel--;

      mobileCarouselContainer.querySelector('[data-js-pages-mobile-carousel]').innerText = `0${Math.abs(this.countMobileCarousel - 1)}`;

     this.#movingCarousel(itemsInCarousel, carouselFrame.offsetWidth, this.countMobileCarousel);
    }

    //HEADER CAROUSEL (TABLET, DESKTOP)

    if (e.target.closest('[data-js-tablet-desktop-carousel]') && e.target.closest('[data-js-tablet-desktop-carousel-prev-button]')) {
      let tabletDesktopCarouselContainer = e.target.closest('[data-js-tablet-desktop-carousel]');
      let itemsInCarousel = [...tabletDesktopCarouselContainer.querySelectorAll('[data-js-tablet-desktop-carousel-item]')];
      let carouselFrame = tabletDesktopCarouselContainer.querySelector('[data-js-tablet-desktop-carousel-window]');
      
      if (this.countTabletDesktopCarousel === 0) return;

      this.countTabletDesktopCarousel++;

      tabletDesktopCarouselContainer.querySelector('[data-js-pages-tablet-desktop-carousel]').innerText = `0${Math.abs(this.countTabletDesktopCarousel - 1)}`;

      this.#movingCarousel(itemsInCarousel, carouselFrame.offsetWidth, this.countTabletDesktopCarousel);
    }

    if (e.target.closest('[data-js-tablet-desktop-carousel]') && e.target.closest('[data-js-tablet-desktop-carousel-next-button]')) {
      let tabletDesktopCarouselContainer = e.target.closest('[data-js-tablet-desktop-carousel]');
      let itemsInCarousel = [...tabletDesktopCarouselContainer.querySelectorAll('[data-js-tablet-desktop-carousel-item]')];
      let carouselFrame = tabletDesktopCarouselContainer.querySelector('[data-js-tablet-desktop-carousel-window]');

      if (this.countTabletDesktopCarousel === 0 - (itemsInCarousel.length - 1)) return;

      this.countTabletDesktopCarousel--;

      tabletDesktopCarouselContainer.querySelector('[data-js-pages-tablet-desktop-carousel]').innerText = `0${Math.abs(this.countTabletDesktopCarousel - 1)}`;

     this.#movingCarousel(itemsInCarousel, carouselFrame.offsetWidth, this.countTabletDesktopCarousel);
    }

    //SALE
    if (e.target.matches('[data-js-sale-open-close-button]') && e.target.closest('[data-js-sale-character-container]')) {
      let saleContainer = e.target.closest('[data-js-sale-character-container]');

      e.target.innerText = '+';
      saleContainer.querySelector('[data-js-sale-open-close-info]').style.transition = '500ms';
      saleContainer.querySelector('[data-js-sale-open-close-info]').classList.toggle('sale__character-info--open');
      saleContainer.classList.toggle('sale__characters-container--active');
      
      if (saleContainer.querySelector('[data-js-sale-open-close-info]').matches('.sale__character-info--open')
        && saleContainer.matches('.sale__characters-container--active')
      ) {
        e.target.innerText = '-';
      }
    }


    if (e.target.matches('[data-js-sale-mini-image]') && e.target.closest('[data-sale-images-container]')) {
      let saleImagesContainer = e.target.closest('[data-sale-images-container]');

      saleImagesContainer.querySelector('[data-js-sale-big-image]').src = e.target.src;
    }

    //CATALOG (OPEN ORDER WINDOW)
    if (e.target.matches('[data-js-buy-button]') && e.target.closest('[data-js-product]')) {
      let productElement = e.target.closest('[data-js-product]');

      document.querySelector('[data-js-html]').classList.toggle('page--hidden');
      document.querySelector('[data-js-popup-layout]').classList.toggle('popup-layout--active');

      //OPEN ORDER WINDOW
      this.#openOrderWindow({
        url: productElement.querySelector('[data-js-product-src]').src,
        name: productElement.querySelector('[data-js-product-name]').innerText,
        price: productElement.querySelector('[data-js-product-price]').innerText,
      });
    }

    //CLOSE ORDER WINDOW
    if (e.target.closest('[data-js-close-order-window]') && e.target.closest('[data-js-order-window]')) {
      document.querySelector('[data-js-order-window]').remove();
      document.querySelector('[data-js-html]').classList.toggle('page--hidden');
      document.querySelector('[data-js-popup-layout]').classList.toggle('popup-layout--active');
    }
  }

  onSubmit(e) {
    if (e.target.matches('[data-js-order-form]')) {
      e.preventDefault();

      e.target.reset();
    }
  }

  //MOVING CAROUSELS
  #movingCarousel(carouselItems, widthFrame, moving) {
    carouselItems.forEach(item => {
      item.style.transition = '500ms';
      item.style.transform = `translateX(${widthFrame * moving}px)`;
    })
  }

  //ORDER WINDOW ELEMENT
  #openOrderWindow(product) {
    let { url, name, price } = product;

    let orderWindow = `
      <div class="popup-layout__popup-window" data-js-order-window>
        <button class="popup-layout__close-window-button" data-js-close-order-window>
          <div class="icon icon--cross-close-popup-order"></div>
        </button>

        <div class="popup-layout__order-window">
          <div class="popup-layout__image-info-form-container">
            <div class="popup-layout__image-info-container">
              <div class="popup-layout__image-container">
                <img
                  src=${url}
                  class="popup-layout__image"
                  alt="Popup Layout Image"
                />
              </div>

              <h2 class="popup-layout__name-product">
                ${name}
              </h2>

              <p class="popup-layout__price-product">
                ${price}
              </p>
            </div>

            <div class="popup-layout__form-container">
              <form class="popup-layout__order-form" data-js-order-form>
                <div class="popup-layout__order-form-inputs-container">
                  <div class="popup-layout__input-container">
                    <label
                      class="popup-layout__input-label"
                      for="fullname"
                    >
                      Full name
                    </label>

                    <input
                      type="text"
                      name="fullname"
                      id="fullname"
                      class="form-field"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div class="popup-layout__input-container">
                    <label
                      class="popup-layout__input-label"
                      for="email"
                    >
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      id="email"
                      class="form-field"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div class="popup-layout__input-container">
                    <label
                      class="popup-layout__input-label"
                      for="cardnumber"
                    >
                      Card number
                    </label>

                    <input
                      type="number"
                      name="cardnumber"
                      id="cardnumber"
                      class="form-field"
                      placeholder="Enter card"
                      required
                    />
                  </div>

                  <div class="popup-layout__input-container">
                    <label
                      class="popup-layout__input-label"
                      for="message"
                    >
                      Comments
                    </label>

                    <textarea
                      rows="8"
                      name="message"
                      id="message"
                      class="form-field form-field--textarea"
                      placeholder="Enter your text"
                  ></textarea>
                  </div>
                </div>
                
                <button class="button">
                  Submit
                </button>
              </form>

              <p class="popup-layout__info-about-submit-form">
                By clicking on “Submit” button, you agree to our <span class="popup-layout__info-about-submit-form popup-layout__info-about-submit-form--span">Privacy Policy</span>, and allow Promodo to use this information for marketing purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;

    document.querySelector('[data-js-popup-layout]').insertAdjacentHTML('beforeend', orderWindow)
  }

  bindEvents () {
    document.addEventListener('click', (e) => this.onClicks(e));
    document.addEventListener('submit', (e) => this.onSubmit(e));
  }
}

new TheWatchSpot();