import { apiRequest } from "./apiClient";

const ENDPOINTS = {
  pledged: "/projects/pledged/",
  mine: "/projects/mine/",
  create: "/projects/",
};

function toProject(raw) {
  const goal = raw.goal_amount ?? raw.goal ?? raw.amount_needed ?? 0;
  const raised = raw.amount_raised ?? raw.raised ?? raw.pledged_amount ?? 0;
  const status = raw.status || (raised >= goal && goal > 0 ? "Completed" : "Active");
  return {
    id: raw.id,
    title: raw.title ?? raw.name ?? "",
    imageUrl: raw.image_url ?? raw.image ?? "",
    goal,
    raised,
    backers: raw.backers_count ?? raw.backers ?? 0,
    deadline: raw.deadline,
    creator: raw.creator_name ?? raw.creator ?? "",
    status: status.charAt(0).toUpperCase() + status.slice(1).toLowerCase(),
  };
}

const toList = (data) => (Array.isArray(data) ? data : data?.results || []);
export async function getPledgedProjects() {
  return toList(await apiRequest(ENDPOINTS.pledged)).map(toProject);
}

export async function getMyProjects() {
  return toList(await apiRequest(ENDPOINTS.mine)).map(toProject);
}

export async function createProject(form) {
  console.log(form);
  const created = await apiRequest(ENDPOINTS.create, {
    method: "POST",
    body: {
      title: form.name.trim(),
      goal_amount: Number(form.amount),
      deadline: form.deadline,
      image_url: form.imageUrl.trim(),
      description: form.description.trim(),
    },
  });
  return toProject(created);
}
