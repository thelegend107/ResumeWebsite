import MD5 from 'crypto-js/md5'
import {
    mdiBookEducation,
    mdiHome,
    mdiLoginVariant,
    mdiLogoutVariant,
    mdiKey,
    mdiHeart,
    mdiHeartOutline,
    mdiBriefcase,
    mdiAccount,
    mdiEmail,
    mdiFilePdfBox,
    mdiLinkedin,
    mdiGithub,
    mdiMicrosoft,
    mdiApplication,
    mdiDatabase,
    mdiDotNet,
    mdiGit,
    mdiIntegratedCircuitChip,
    mdiLanguageC,
    mdiLanguageCpp,
    mdiLanguageCsharp,
    mdiLanguageCss3,
    mdiLanguageHtml5,
    mdiLanguageJava,
    mdiLanguageJavascript,
    mdiLanguagePython,
    mdiMathIntegralBox,
    mdiMicrosoftAzure,
    mdiMicrosoftAzureDevops,
    mdiMicrosoftVisualStudio,
    mdiMicrosoftVisualStudioCode,
    mdiSalesforce,
    mdiSass,
    mdiVuejs,
    mdiTools,
    mdiFileCertificate,
    mdiPrinter,
    mdiWeatherNight,
    mdiWeatherSunny,
    mdiLanguageTypescript,
    mdiTailwind,
    mdiReact
} from '@mdi/js'

export const iconSize = 20

export const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
]

export const statusCode = {
    401: {
        name: '401: Unauthorized',
        description: [
            "You don't have permissions for this page.",
            'Please check your login info and permissions and try again.'
        ]
    },
    403: {
        name: '403: Forbidden',
        description: [
            "You don't have permissions for this page.",
            'Please check your login info and permissions and try again.'
        ]
    },
    404: {
        name: '404: Not Found',
        description: ['The requested route was not found.', 'Go home you are drunk.']
    }
}

export function displayAddress(obj) {
    let addressArray = []
    /*     if (obj.address1)
          addressArray.push(obj.address1); */
    if (obj.address2) addressArray.push(obj.address2)
    if (obj.city || obj.state) addressArray.push((obj.city + ' ' + obj.state.stateCode).trim())
    // The API's JSON serializer turns ISO2 into isO2
    if (obj.country?.isO2) addressArray.push(obj.country.isO2)

    return addressArray.join(', ')
}

export function displayDate(string) {
    let displayDate = ''

    const date = new Date(string)
    const month = date.getMonth()
    const year = date.getFullYear()

    displayDate += monthNames[month] + ' ' + year

    return displayDate
}

// A missing end date means the job or degree is ongoing
export function displayDateRange(start, end) {
    const from = start ? displayDate(start) : ''
    const to = end ? displayDate(end) : 'Present'

    return from ? from + ' - ' + to : to
}

export async function getUserInfo() {
    const response = await fetch('/.auth/me')
    const payload = await response.json()
    const { clientPrincipal } = payload
    return clientPrincipal
}

// Get Profile Pic based on Gravatar
export function getGravatarProfilePic(email, size = 250) {
    let baseUrl = 'https://gravatar.com/avatar/'
    let emailHash = MD5(email)

    let url = baseUrl + emailHash + '?size=' + size
    return url
}

export function getIconPath(name) {
    let path = null
    switch (name.trim().toLowerCase()) {
        case 'heart':
            path = mdiHeart
            break
        case 'heartoutline':
            path = mdiHeartOutline
            break
        case 'certificate':
            path = mdiFileCertificate
            break
        case 'print':
            path = mdiPrinter
            break
        case 'dark':
            path = mdiWeatherNight
            break
        case 'light':
            path = mdiWeatherSunny
            break
        case 'key':
            path = mdiKey
            break
        case 'login':
            path = mdiHeartOutline
            break
        case 'loginvariant':
            path = mdiLoginVariant
            break
        case 'logoutvariant':
            path = mdiLogoutVariant
            break
        case 'home':
            path = mdiHome
            break
        case 'bookeducation':
            path = mdiBookEducation
            break
        case 'briefcase':
            path = mdiBriefcase
            break
        case 'tools':
            path = mdiTools
            break

        case 'linkedin':
            path = mdiLinkedin
            break
        case 'github':
            path = mdiGithub
            break
        case 'microsoft':
            path = mdiMicrosoft
            break
        case 'gravatar':
            path = mdiAccount
            break
        case 'pdf':
            path = mdiFilePdfBox
            break
        case 'email':
            path = mdiEmail
            break

        case 'azure':
            path = mdiMicrosoftAzure
            break
        case 'azure devops':
            path = mdiMicrosoftAzureDevops
            break
        case 'git':
            path = mdiGit
            break
        /*         case "boomi":
                path = mdiIntegratedCircuitChip;
                break; */
        case 'visual studio':
            path = mdiMicrosoftVisualStudio
            break
        case 'vscode':
            path = mdiMicrosoftVisualStudioCode
            break
        case 'pycharm':
            path = mdiLanguagePython
            break
        case 'matlab':
            path = mdiMathIntegralBox
            break

        case 'c#':
            path = mdiLanguageCsharp
            break
        case 'c++':
            path = mdiLanguageCpp
            break
        case 'c':
            path = mdiLanguageC
            break
        case 'python':
            path = mdiLanguagePython
            break
        case 'java':
            path = mdiLanguageJava
            break
        case 'javascript':
            path = mdiLanguageJavascript
            break
        case 'verilog':
            path = mdiIntegratedCircuitChip
            break
        case 'html':
            path = mdiLanguageHtml5
            break
        case 'css':
            path = mdiLanguageCss3
            break
        case 'sass':
            path = mdiSass
            break
        case 'tailwind':
            path = mdiTailwind
            break
        case 'jquery':
            path = mdiLanguageJavascript
            break
        case 'typescript':
            path = mdiLanguageTypescript
            break

        case '.net':
            path = mdiDotNet
            break
        case '.net framework':
            path = mdiDotNet
            break
        case 'vue.js':
            path = mdiVuejs
            break
        case 'react.js':
            path = mdiReact
            break

        case 'oracle sql':
            path = mdiDatabase
            break
        case 'microsoft sql':
            path = mdiDatabase
            break
        case 'mysql':
            path = mdiDatabase
            break
        case 'nosql':
            path = mdiDatabase
            break
        case 'postgresql':
            path = mdiDatabase
            break

        case 'salesforce':
            path = mdiSalesforce
            break
        default:
            path = mdiApplication
            break
    }

    return path
}

export function uniqueArray(a) {
    function onlyUnique(value, index, self) {
        return self.indexOf(value) === index
    }

    var unique = a.filter(onlyUnique)

    return unique
}
