using System.Reflection;
using System.Text.Json;
using System.Text.Json.Serialization.Metadata;
using Thelegend107.Data.Lib.Entities;

namespace ResumeAPI
{
    /// <summary>
    /// JSON options for the public resume endpoint. The endpoint is anonymous, so private
    /// fields on the shared entities must never be written to a response.
    /// </summary>
    public static class PublicJson
    {
        private static readonly Dictionary<Type, string[]> PrivateFields = new Dictionary<Type, string[]>()
        {
            [typeof(User)] = new[] { nameof(User.PhoneNumber), nameof(User.AddressId) },
            [typeof(WorkExperience)] = new[] { nameof(WorkExperience.PayRate) },
        };

        public static readonly JsonSerializerOptions Options = new JsonSerializerOptions()
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            TypeInfoResolver = new DefaultJsonTypeInfoResolver { Modifiers = { RemovePrivateFields } },
        };

        private static void RemovePrivateFields(JsonTypeInfo typeInfo)
        {
            if (!PrivateFields.TryGetValue(typeInfo.Type, out string[]? hidden))
                return;

            for (int i = typeInfo.Properties.Count - 1; i >= 0; i--)
            {
                if (typeInfo.Properties[i].AttributeProvider is MemberInfo member && hidden.Contains(member.Name))
                    typeInfo.Properties.RemoveAt(i);
            }
        }
    }
}
