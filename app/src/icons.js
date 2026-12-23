import {
  mdiFilePdfBox,
  mdiGithub,
  mdiHeart,
  mdiHeartOutline,
  mdiHome,
  mdiLink,
  mdiLinkedin,
  mdiLoginVariant,
  mdiLogoutVariant,
  mdiMicrosoft,
  mdiSalesforce,
  mdiWeatherNight,
  mdiWeatherSunny,
  mdiWeb
} from '@mdi/js'

export const controlIconSize = 20
export const profileIconSize = 24

export const icons = {
  dark: mdiWeatherNight,
  github: mdiGithub,
  heart: mdiHeart,
  heartOutline: mdiHeartOutline,
  home: mdiHome,
  light: mdiWeatherSunny,
  logIn: mdiLoginVariant,
  logOut: mdiLogoutVariant,
  microsoft: mdiMicrosoft,
  pdf: mdiFilePdfBox
}

const profileIcons = {
  github: mdiGithub,
  linkedin: mdiLinkedin,
  portfolio: mdiWeb,
  salesforce: mdiSalesforce
}

const toKey = (name) => name.trim().toLowerCase()

export const getProfileIcon = (name) => profileIcons[toKey(name)] ?? mdiLink
