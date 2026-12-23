using Azure.Core.Serialization;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using ResumeAPI.Models;
using System.Net;
using Thelegend107.Data.Lib.Entities;
using Thelegend107.Data.Lib.Services;

namespace ResumeAPI
{
    public class Resume
    {
        private readonly UserService _userService;
        private readonly EducationService _educationService;
        private readonly WorkExperienceService _workExperienceService;
        private readonly SkillService _skillService;
        private readonly CertificateService _certificateService;
        private readonly LinkService _linkService;
        private readonly JsonObjectSerializer _jsonObjectSerializer;

        public Resume(UserService userService, EducationService educationService, WorkExperienceService workExperienceService, SkillService skillService, CertificateService certificateService, LinkService linkService)
        {
            _userService = userService;
            _educationService = educationService;
            _workExperienceService = workExperienceService;
            _skillService = skillService;
            _certificateService = certificateService;
            _linkService = linkService;
            _jsonObjectSerializer = new JsonObjectSerializer(PublicJson.Options);
        }

        [Function("GetUserResume")]
        public async Task<HttpResponseData> GetUserResume([HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "UserResume/{parameter}")] HttpRequestData req, string parameter)
        {
            if (string.IsNullOrWhiteSpace(parameter))
                return req.CreateResponse(HttpStatusCode.NotFound);

            ResumeModel? model = await GetResumeModelAsync(parameter);

            if (model == null)
                return req.CreateResponse(HttpStatusCode.NotFound);

            HttpResponseData response = req.CreateResponse(HttpStatusCode.OK);
            await response.WriteAsJsonAsync(model, _jsonObjectSerializer);

            return response;
        }

        public async Task<ResumeModel?> GetResumeModelAsync(string parameter)
        {
            ResumeModel model = new ResumeModel();

            if (int.TryParse(parameter, out int userId))
                model.User = await _userService.RetrieveUserById(userId);
            else
                model.User = await _userService.RetrieveUserByEmail(parameter);

            if (model.User == null)
                return null;

            Task<IEnumerable<Education>> educationsTask = _educationService.RetrieveEducations(model.User.Id);
            Task<IEnumerable<WorkExperience>> workExperiencesTask = _workExperienceService.RetrieveWorkExperiences(model.User.Id);
            Task<IEnumerable<Skill>> skillsTask = _skillService.RetrieveSkills(model.User.Id);
            Task<IEnumerable<Certificate>> certificatesTask = _certificateService.RetrieveCertifcates(model.User.Id);
            Task<IEnumerable<Link>> linksTask = _linkService.RetrieveLinks(model.User.Id);

            await Task.WhenAll(educationsTask, workExperiencesTask, skillsTask, certificatesTask, linksTask);

            model.Educations = await educationsTask;
            model.WorkExperiences = await workExperiencesTask;
            model.Skills = await skillsTask;
            model.Certificates = await certificatesTask;
            model.Links = await linksTask;

            return model;
        }
    }
}
