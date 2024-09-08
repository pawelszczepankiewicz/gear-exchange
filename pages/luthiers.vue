<template>
  <div class="luthiers">
    <h1 class="luthiers-title">
      {{ $t('findLuthier') }}
    </h1>
    <p class="luthiers-cta">
      <a href="mailto:kontakt@muzovo.pl">{{ $t('luthiersCta') }}</a>
    </p>
    <div class="search-luthier-wrapper">
      <input
        class="search-luthier"
        type="text"
        v-model="searchQuery"
        :placeholder="$t('findLuthier')"
      />
    </div>
    <div
      v-if="filteredLuthiers.length > 0"
      class="luthiers-card-wrapper"
      v-for="luthier in filteredLuthiers"
    >
      <div class="luthiers-card">
        <div class="luthiers-card-img-contact">
          <NuxtImg
            class="luthiers-card-image"
            :src="luthier.profilePictureUrl"
            loading="lazy"
          />
          <p class="luthiers-card-img-contact-item">
            <a :href="'mailto:' + luthier.contactInfo.email">
              {{ luthier.contactInfo.email }}</a
            >
          </p>
          <p class="luthiers-card-img-contact-item">
            <a :href="`tel:${luthier.contactInfo.phone}`">
              {{ luthier.contactInfo.phone }}</a
            >
          </p>
          <p class="luthiers-card-img-contact-item">
            <NuxtLink :to="luthier.contactInfo.website.url" target="_blank">
              {{ luthier.contactInfo.website.label }}
            </NuxtLink>
          </p>
          <p></p>
          <p class="luthiers-card-img-contact-item">
            {{
              luthier.contactInfo.address.street +
              ', ' +
              luthier.contactInfo.address.city
            }}
          </p>
          <p class="luthiers-card-img-contact-item">
            {{
              luthier.contactInfo.address.zipCode +
              ', ' +
              luthier.contactInfo.address.country
            }}
          </p>
        </div>
        <div class="luthiers-card-main-info">
          <h2 class="luthiers-card-main-info-name">
            {{ luthier.name.label[currentLocale] }}
          </h2>
          <p class="luthiers-card-main-info-desc">
            {{ luthier.description.label[currentLocale] }}
          </p>
          <p class="luthiers-card-main-info-item">
            {{ $t('paymentMethods') }}
            <span class="info-item" v-for="method in luthier.paymentMethods"
              >{{ method.label[currentLocale] + ' ' }}
            </span>
          </p>
          <p class="luthiers-card-main-info-item">
            {{ $t('handoverMethod') }}
            <span
              class="info-item"
              v-for="handover in luthier.intrumentsHandover"
              >{{ handover.label[currentLocale] + ' ' }}
            </span>
          </p>
          <p class="luthiers-card-main-info-item">
            {{ $t('selfMadeInstruments') }}
            <span class="info-item">{{
              luthier.selfMadeInstruments.label[currentLocale]
            }}</span>
          </p>
          <p class="luthiers-card-main-info-item">
            {{ $t('openHours') }}
            <span class="info-item" v-for="day in luthier.openHours"
              >{{
                day.label[currentLocale] +
                ' ' +
                day.value.from +
                '-' +
                day.value.to
              }}
            </span>
          </p>
        </div>
      </div>
    </div>
    <div class="no-luthiers" v-else>{{ $t('plpNoOffers') }}</div>
    <div class="luthiers-card-wrapper">
      <div class="luthiers-card" style="justify-content: center">
        <p class="luthiers-cta">
          <a href="mailto:kontakt@muzovo.pl">{{ $t('luthiersCta') }}</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Muzovo | Lutnicy',
  ogTitle: 'Muzovo | Lutnicy',
  description:
    'Znajdź lutnika w Twojej okolicy, który spełni Twoje oczekiwania.',
  ogDescription:
    'Znajdź lutnika w Twojej okolicy, który spełni Twoje oczekiwania.',
  ogImage: 'https://www.muzovo.pl/muzovo-bg.webp',
  twitterCard: 'summary_large_image',
});

const { locale } = useI18n();
const currentLocale = locale.value as Locale;

const searchQuery = ref('');

const luthiers = ref([
  {
    id: 'asd123ert678',
    name: {
      label: {
        pl: 'Przykładowa Pracownia lutnicza',
        en: 'Sample Luthiers Shop',
      },
    },
    contactInfo: {
      email: 'lutnik@sample.com',
      phone: '+48 123 456 789',
      website: { url: 'https://www.smaple.com', label: 'www.sample.com' },
      address: {
        street: 'Lutnicza 23',
        city: 'Lutnikowo',
        state: 'Lutni',
        country: 'Polska',
        zipCode: '44-444',
      },
    },
    description: {
      label: {
        en: `Welcome to the Luthier's Workshop, where tradition meets innovation. Our shop specializes in crafting high-quality, custom-made string instruments, including guitars, violins, cellos, and more. Each instrument is meticulously handcrafted using the finest materials and techniques passed down through generations.`,
        pl: `Witamy w Pracowni Lutniczej, gdzie tradycja spotyka się z innowacją. Nasz sklep specjalizuje się w tworzeniu wysokiej jakości, ręcznie robionych instrumentów strunowych, w tym gitar, skrzypiec, wiolonczel i innych. Każdy instrument jest starannie ręcznie wykonany przy użyciu najlepszych materiałów i technik przekazywanych z pokolenia na pokolenie.`,
      },
    },
    profilePictureUrl:
      'https://firebasestorage.googleapis.com/v0/b/gearexchange-66033.appspot.com/o/misc%2Fguitar-bg.jpg?alt=media&token=92650885-025f-427f-a152-6dbb5166f2bc',
    paymentMethods: [
      { type: 'card', label: { pl: 'Karta', en: 'Card' } },
      { type: 'cash', label: { pl: 'Gotówka', en: 'Cash' } },
    ],
    selfMadeInstruments: { label: { pl: 'Tak', en: 'Yes' } },
    intrumentsHandover: [
      {
        label: { pl: 'Dojazd do klienta', en: 'On-site visit' },
      },
      { label: { pl: 'Na miejscu', en: 'At luthiers' } },
      { label: { pl: 'Wysyłka', en: 'Shipping' } },
    ],
    openHours: [
      {
        label: { pl: 'Poniedziałek', en: 'Monady' },
        value: { from: 8, to: 16 },
      },
      {
        label: { pl: 'Wtorek', en: 'Tuesday' },
        value: { from: 8, to: 16 },
      },
      {
        label: { pl: 'Środa', en: 'Wednesdays' },
        value: { from: 8, to: 16 },
      },
      {
        label: { pl: 'Czwartek', en: 'Thursday' },
        value: { from: 8, to: 16 },
      },
      {
        label: { pl: 'Piątek', en: 'Friday' },
        value: { from: 8, to: 16 },
      },
    ],
  },
] as LuthierShop[]);

const filteredLuthiers = computed(() => {
  if (!searchQuery.value) {
    return luthiers.value;
  }

  const query = searchQuery.value.toLowerCase();

  return luthiers.value.filter((luthier) => {
    const localeValue = locale.value as keyof typeof luthier.name.label;

    return (
      luthier.name.label[localeValue].toLowerCase().includes(query) ||
      luthier.contactInfo.email.toLowerCase().includes(query) ||
      luthier.contactInfo.phone.includes(query) ||
      luthier.contactInfo.website.label.toLowerCase().includes(query) ||
      luthier.contactInfo.address.street.toLowerCase().includes(query) ||
      luthier.contactInfo.address.city.toLowerCase().includes(query) ||
      luthier.contactInfo.address.zipCode.includes(query) ||
      luthier.contactInfo.address.country.toLowerCase().includes(query)
    );
  });
});
</script>

<style lang="scss" scoped>
.search-luthier {
  &-wrapper {
    text-align: center;
  }

  @include input-primary;
  width: 100%;
  box-sizing: border-box;
  margin: 0 0 20px 0;
  max-width: 300px;
}

.no-luthiers {
  text-align: center;
  margin: 50px 0;
}

.luthiers {
  &-title {
    text-align: center;
  }

  &-cta {
    text-align: center;
  }

  &-card {
    &-wrapper {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-bottom: 20px;
    }

    display: flex;
    flex-direction: column;
    border: 1px solid var(--button-border);
    border-radius: 10px;
    padding: 10px;
    width: 95%;
    max-width: 800px;

    @include for-tablet() {
      flex-direction: row;
    }

    @include for-desktop() {
      flex-direction: row;
    }

    &-img-contact {
      &-item {
        margin: 5px 0;
      }
    }

    &-main-info {
      padding: 20px 0 10px 0;

      @include for-tablet() {
        padding: 0 10px;
      }

      @include for-desktop() {
        padding: 0 10px;
      }

      &-name {
        margin: 0;
      }

      &-item {
        margin: 5px 0;
        font-size: 14px;
      }
    }

    &-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 10px;

      @include for-tablet() {
        width: 200px;
        height: 200px;
      }

      @include for-desktop() {
        width: 200px;
        height: 200px;
      }
    }
  }
}

.info-item {
  display: inline-block;
  border: 1px solid var(--medium-grey);
  border-radius: 5px;
  margin: 2px 2px;
  padding: 0 4px;
}
</style>
