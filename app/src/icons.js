import {
  mdiFilePdfBox,
  mdiGit,
  mdiGithub,
  mdiHeart,
  mdiHeartOutline,
  mdiHome,
  mdiJquery,
  mdiLanguageCss3,
  mdiLanguageHtml5,
  mdiLanguageJava,
  mdiLanguageJavascript,
  mdiLanguagePython,
  mdiLanguageTypescript,
  mdiLink,
  mdiLinkedin,
  mdiLoginVariant,
  mdiLogoutVariant,
  mdiMicrosoft,
  mdiMicrosoftAzure,
  mdiMicrosoftAzureDevops,
  mdiMicrosoftVisualStudio,
  mdiMicrosoftVisualStudioCode,
  mdiNuxt,
  mdiReact,
  mdiSalesforce,
  mdiSass,
  mdiTailwind,
  mdiVuejs,
  mdiWeatherNight,
  mdiWeatherSunny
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
  salesforce: mdiSalesforce
}

const skillLogos = {
  azure: mdiMicrosoftAzure,
  'azure devops': mdiMicrosoftAzureDevops,
  css: mdiLanguageCss3,
  git: mdiGit,
  html: mdiLanguageHtml5,
  java: mdiLanguageJava,
  javascript: mdiLanguageJavascript,
  jquery: mdiJquery,
  'nuxt.js': mdiNuxt,
  python: mdiLanguagePython,
  'react.js': mdiReact,
  salesforce: mdiSalesforce,
  sass: mdiSass,
  tailwind: mdiTailwind,
  typescript: mdiLanguageTypescript,
  'visual studio': mdiMicrosoftVisualStudio,
  vscode: mdiMicrosoftVisualStudioCode,
  'vue.js': mdiVuejs
}

const toKey = (name) => name.trim().toLowerCase()

export const getProfileIcon = (name) => profileIcons[toKey(name)] ?? mdiLink
export const getSkillLogo = (name) => skillLogos[toKey(name)]
