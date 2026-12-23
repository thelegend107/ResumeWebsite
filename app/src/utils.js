import MD5 from 'crypto-js/md5'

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
        description: ["This page doesn't exist.", 'Go home you are drunk.']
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

    return from ? from + ' – ' + to : to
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

export const uniqueArray = (items) => [...new Set(items)]
