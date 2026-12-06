type UserProfile = {
  id: number;
  username: string;
  settings?: {
    notifications?: boolean;
  };
};

const user1: UserProfile = {
  id: 234,
  username: "Mais",
  settings: { notifications: true },
}; 
const user2: UserProfile = { id: 289, username: "Amani" }; 
const user3: UserProfile = { id: 907, username: "Paula", settings: {} }; 

function isValid(user: UserProfile): boolean {
  
  if (user.settings === undefined) return true;

  
  if (user.settings.notifications === undefined) return true;

  
  return typeof user.settings.notifications === "boolean";
}

function isNotified(user: UserProfile): boolean {
  return user.settings?.notifications ?? false;
}

[user1, user2, user3].forEach((user) => {
  console.log(
    user.username,
    isValid(user) ? "valid" : "invalid",
    isNotified(user),
  );
});

// Mais valid true
// Amani valid false
// Paula valid false
