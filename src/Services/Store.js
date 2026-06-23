const DRAFT_KEY = "questionDraft";
const POSTS_KEY = "posts";

export const initialDraft = {
  id: "",
  subject: "",
  scenario: "",
  scenarioImage: "",
  character: "",
  options: [
    { option: "A", text: "", reason: "", image: "", isCorrect: false },
    { option: "B", text: "", reason: "", image: "", isCorrect: false },
    { option: "C", text: "", reason: "", image: "", isCorrect: false },
    { option: "D", text: "", reason: "", image: "", isCorrect: false }
  ]
};

export function hydrateDraft() {
  const savedDraft = localStorage.getItem(DRAFT_KEY);

  if (!savedDraft) return initialDraft;

  try {
    return JSON.parse(savedDraft);
  } catch {
    return initialDraft;
  }
}

export function saveDraft(draft) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

export function hydratePosts() {
  const savedPosts = localStorage.getItem(POSTS_KEY);

  if (!savedPosts) return [];

  try {
    return JSON.parse(savedPosts);
  } catch {
    return [];
  }
}

export function publishPost(draft) {
  const posts = hydratePosts();

  const newPost = {
    ...draft,
    id: Date.now()
  };

  localStorage.setItem(POSTS_KEY, JSON.stringify([...posts, newPost]));

  clearDraft();

  return newPost;
}