import {
  mdiCheck,
  mdiContentCopy,
  mdiGithub,
  mdiHeart,
  mdiHeartOutline,
  mdiHomeOutline,
  mdiLink,
  mdiLinkedin,
  mdiLogin,
  mdiLogout,
  mdiMicrosoft,
  mdiSalesforce,
  mdiTrayArrowDown,
  mdiWeb,
  mdiWhiteBalanceSunny
} from '@mdi/js'

const moon =
  'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8C12.92 3.04 12.46 3 12 3Z'

export const controlIconSize = 20
export const profileIconSize = 24

export const icons = {
  copy: mdiContentCopy,
  dark: moon,
  done: mdiCheck,
  github: mdiGithub,
  heart: mdiHeart,
  heartOutline: mdiHeartOutline,
  home: mdiHomeOutline,
  light: mdiWhiteBalanceSunny,
  logIn: mdiLogin,
  logOut: mdiLogout,
  microsoft: mdiMicrosoft,
  save: mdiTrayArrowDown
}

const profileIcons = {
  github: mdiGithub,
  linkedin: mdiLinkedin,
  portfolio: mdiWeb,
  salesforce: mdiSalesforce
}

const toKey = (name) => name.trim().toLowerCase()

export const getProfileIcon = (name) => profileIcons[toKey(name)] ?? mdiLink
