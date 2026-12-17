import { apiRequest } from "./apiClient";

const ENDPOINTS = {
  profile: "/api/profile/profile", // ends with a slash
  pledged: "/api/profile/pledges", // no slash at the end
  create: "/api/profile/createproject", // no slash at the end
};


function toProject(raw) {
  console.log(raw);
  
  const goal = raw.goalAmount ?? 0;
  const raised = raw.amountRaised ?? 0;
  const status = raw.status || (raised >= goal && goal > 0 ? "completed" : "active");
  return {
    id: raw.id,
    title: raw.name ?? "",
    description: raw.description ?? "",
    imageUrl: raw.imageUrl ?? "",
    goal,
    raised,
    backers: raw.pledgersCount ?? 0,
    deadline: raw.deadline,
    creator: raw.creatorName ?? "",
    status: status.charAt(0).toUpperCase() + status.slice(1).toLowerCase(),
  };
}

// Both profile endpoints wrap the list: { ..., projects: [...] }
const toList = (data) => data?.projects || [];

// get Name, email and the projects the user created.
export async function getProfile() {
  const data = await apiRequest(ENDPOINTS.profile);
  return {
    name: data?.name ?? "",
    email: data?.email ?? "",
    projects: toList(data).map(toProject),
  };
}

export async function getMyProjects() {
  return (await getProfile()).projects;
}

export async function getPledgedProjects() {
  const data = await apiRequest(ENDPOINTS.pledged);
  return {
    name: data?.name ?? "",
    email: data?.email ?? "",
    projects: toList(data).map(toProject),
  };
}

export async function createProject(form) {
  const todayUtc = new Date().toISOString().slice(0, 10);
  if (!form.deadline || form.deadline <= todayUtc) {
    throw new Error("Deadline must be a future date.");
  }

  const created = await apiRequest(ENDPOINTS.create, {
    method: "POST",
    body: {
      name: form.name.trim(),
      description: form.description.trim(),
      goalAmount: Number(form.amount),
      deadline: form.deadline,
      imageUrl: form.imageUrl.trim(),
    },
  });
  return toProject(created);
}