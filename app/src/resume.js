import { shallowRef } from 'vue'

export const OWNER_EMAIL = 'mma.ayoub@outlook.com'

const RESUME_URL = '/api/userResume/' + OWNER_EMAIL
const REQUEST_TIMEOUT_MS = 30000

export const resume = shallowRef(null)

let pendingRequest = null

const byId = (list) => [...(list ?? [])].sort((a, b) => a.id - b.id)

function toResume(payload) {
  if (!payload?.user) throw new Error('The API returned no resume')

  const { user } = payload
  const profiles = byId(payload.links).filter((x) => x.url && x.name !== 'PDF')
  const email = user.email && { id: 'email', name: 'Email', url: 'mailto:' + user.email }

  return {
    user,
    links: email ? [email, ...profiles] : profiles,
    workExperiences: byId(payload.workExperiences).map((job) => ({
      ...job,
      workExperienceItems: byId(job.workExperienceItems)
    })),
    skills: byId(payload.skills),
    educations: byId(payload.educations).map((education) => ({
      ...education,
      educationItems: byId(education.educationItems)
    })),
    certificates: byId(payload.certificates)
  }
}

async function requestResume() {
  const response = await fetch(RESUME_URL, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
  if (!response.ok) throw new Error(`Resume request failed with status ${response.status}`)

  return toResume(await response.json())
}

export async function loadResume() {
  if (resume.value) return

  pendingRequest ??= requestResume()
  try {
    resume.value = await pendingRequest
  } catch (error) {
    console.error(error)
  } finally {
    pendingRequest = null
  }
}
