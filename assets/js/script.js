
      if (window.Swiper) {
        new window.Swiper('.main-swiper-slider', {
          spaceBetween: 30,
          effect: 'fade',
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
        });
      }

      const scentFinder = document.querySelector('.scent-finder');

      if (scentFinder) {
        const scents = {
          forest: {
            name: 'Silent Forest',
            image: 'assets/images/product-Silent Forest.png',
            notes: 'Fresh Pine · Cedarwood · Sandalwood',
            description: '싱그러운 숲의 향과 깊은 우디 노트가 어우러져 차분하고 고요한 공간을 완성합니다.'
          },
          linen: {
            name: 'Warm Linen',
            image: 'assets/images/product-Warm Linen.png',
            notes: 'Fresh Soap · White Rose · White Musk',
            description: '깨끗한 비누 향과 부드러운 플로럴 향이 어우러져 편안한 공간을 완성합니다.'
          },
          terrace: {
            name: 'Sunset Terrace',
            image: 'assets/images/product-Sunset Terrace.png',
            notes: 'Grapefruit · Basil · Amber',
            description: '산뜻한 시트러스 향에 허브와 앰버를 더해 활기차고 따뜻한 분위기를 전합니다.'
          }
        };
        const moodToScent = {
          calm: 'forest',
          refreshing: 'terrace',
          cozy: 'linen'
        };
        const familyToScent = {
          woody: 'forest',
          soft: 'linen',
          citrus: 'terrace'
        };
        const momentToScent = {
          morning: 'terrace',
          daytime: 'forest',
          evening: 'linen'
        };
        const moodDescriptions = {
          calm: '차분한',
          refreshing: '상쾌한',
          cozy: '포근한'
        };
        const familyDescriptions = {
          woody: '우디·그린',
          soft: '클린·플로럴',
          citrus: '시트러스·허브'
        };
        const momentDescriptions = {
          morning: '아침의 시작',
          daytime: '집중이 필요한 낮',
          evening: '저녁의 휴식'
        };
        const image = scentFinder.querySelector('[data-recommendation-image]');
        const name = scentFinder.querySelector('[data-recommendation-name]');
        const notes = scentFinder.querySelector('[data-recommendation-notes]');
        const context = scentFinder.querySelector('[data-recommendation-context]');
        const description = scentFinder.querySelector('[data-recommendation-description]');
        const resultPrompt = scentFinder.querySelector('[data-result-prompt]');
        const resultContent = scentFinder.querySelector('[data-result-content]');
        const submitButton = scentFinder.querySelector('.scent-submit');
        const optionGroups = [...scentFinder.querySelectorAll('.scent-options')];

        const renderRecommendation = () => {
          const selectedSpace = scentFinder.querySelector('[data-option-group="space"] .is-selected');
          const selectedMood = scentFinder.querySelector('[data-option-group="mood"] .is-selected');
          const selectedFamily = scentFinder.querySelector('[data-option-group="family"] .is-selected');
          const selectedMoment = scentFinder.querySelector('[data-option-group="moment"] .is-selected');
          const scores = {
            forest: 0,
            linen: 0,
            terrace: 0
          };
          const spaceScent = {
            bedroom: 'linen',
            living: 'terrace',
            study: 'forest'
          }[selectedSpace.dataset.value];
          const answers = [
            moodToScent[selectedMood.dataset.value],
            familyToScent[selectedFamily.dataset.value],
            momentToScent[selectedMoment.dataset.value],
            spaceScent
          ];

          answers.forEach((scentKey) => {
            scores[scentKey] += 1;
          });

          const highestScore = Math.max(...Object.values(scores));
          const tieBreakOrder = [
            familyToScent[selectedFamily.dataset.value],
            moodToScent[selectedMood.dataset.value],
            spaceScent,
            momentToScent[selectedMoment.dataset.value]
          ];
          const recommendedScentKey = tieBreakOrder.find((scentKey) => scores[scentKey] === highestScore);
          const scent = scents[recommendedScentKey];
          const spaceName = selectedSpace.textContent.trim();

          image.src = scent.image;
          image.alt = `${scent.name} 디퓨저`;
          name.textContent = scent.name;
          notes.textContent = scent.notes;
          context.textContent = `${spaceName} · ${moodDescriptions[selectedMood.dataset.value]} 분위기 · ${familyDescriptions[selectedFamily.dataset.value]} · ${momentDescriptions[selectedMoment.dataset.value]}`;
          description.textContent = scent.description;
        };

        const hideRecommendation = () => {
          resultContent.hidden = true;
          resultPrompt.hidden = false;
        };

        const updateSubmitState = () => {
          submitButton.disabled = !optionGroups.every((group) => group.querySelector('.is-selected'));
        };

        optionGroups.forEach((group) => {
          group.addEventListener('click', (event) => {
            const option = event.target.closest('.scent-option');

            if (!option || !group.contains(option)) {
              return;
            }

            group.querySelectorAll('.scent-option').forEach((button) => {
              const isSelected = button === option;
              button.classList.toggle('is-selected', isSelected);
              button.setAttribute('aria-pressed', String(isSelected));
            });

            hideRecommendation();
            updateSubmitState();
          });
        });

        submitButton.addEventListener('click', () => {
          if (submitButton.disabled) {
            return;
          }

          renderRecommendation();
          resultPrompt.hidden = true;
          resultContent.hidden = false;
        });

        scentFinder.querySelector('.scent-reset').addEventListener('click', () => {
          optionGroups.forEach((group) => {
            group.querySelectorAll('.scent-option').forEach((button) => {
              button.classList.remove('is-selected');
              button.setAttribute('aria-pressed', 'false');
            });
          });

          hideRecommendation();
          updateSubmitState();
        });

        hideRecommendation();
        updateSubmitState();
      }

      const scentDetails = {
        forest: {
          name: 'Silent Forest',
          diffusion: 4,
          weight: 4,
          longevity: 5,
          spaces: ['서재', '침실', '작업실']
        },
        linen: {
          name: 'Warm Linen',
          diffusion: 3,
          weight: 3,
          longevity: 4,
          spaces: ['침실', '드레스룸', '파우더룸']
        },
        terrace: {
          name: 'Sunset Terrace',
          diffusion: 5,
          weight: 2,
          longevity: 3,
          spaces: ['거실', '주방', '현관']
        }
      };

      const updateMeter = (card, meterName, score) => {
        const meter = card.querySelector(`[data-meter="${meterName}"]`);
        meter.replaceChildren(...Array.from({ length: 5 }, (_, index) => {
          const indicator = document.createElement('span');
          const isFilled = index < score;
          indicator.classList.toggle('is-filled', isFilled);
          indicator.setAttribute('aria-hidden', 'true');
          return indicator;
        }));
        meter.setAttribute('aria-label', `${score}점 만점에 ${score}점`);
      };

      document.querySelectorAll('.scent-card').forEach((card) => {
        const detailButton = card.querySelector('[data-scent-detail]');
        const closeButton = card.querySelector('.scent-detail-back');
        const detailFace = card.querySelector('.scent-card-back');

        detailButton.addEventListener('click', () => {
          const scent = scentDetails[detailButton.dataset.scentDetail];

          if (!scent) {
            return;
          }

          updateMeter(card, 'diffusion', scent.diffusion);
          updateMeter(card, 'weight', scent.weight);
          updateMeter(card, 'longevity', scent.longevity);
          card.querySelector('.scent-detail-title').textContent = `${scent.name.toUpperCase()} · SCENT SPECTRUM:`;
          card.querySelector('[data-scent-spaces]').replaceChildren(...scent.spaces.map((space) => {
            const item = document.createElement('li');
            item.textContent = space;
            return item;
          }));
          card.classList.add('is-flipped');
          detailFace.inert = false;
          detailButton.setAttribute('aria-expanded', 'true');
          closeButton.focus();
        });

        closeButton.addEventListener('click', () => {
          card.classList.remove('is-flipped');
          detailFace.inert = true;
          detailButton.setAttribute('aria-expanded', 'false');
          detailButton.focus();
        });

      });

      document.querySelectorAll('[data-story-scent]').forEach((button) => {
        button.addEventListener('click', () => {
          const scentKey = button.dataset.storyScent;
          const collectionButton = document.querySelector(`[data-scent-detail="${scentKey}"]`);
          const collectionSection = document.querySelector('#signature');

          if (!collectionButton || !collectionSection) {
            return;
          }

          collectionButton.click();
          collectionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    