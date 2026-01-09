interface Entitlements {
  maxMessagesPerDay: number;
}

type User = "regular";

export const entitlementsByUserType: Record<User, Entitlements> = {
  /*
   * For users with an account
   */
  regular: {
    maxMessagesPerDay: 50,
  },

  /*
   * TODO: For users with an account and a paid membership
   */
};
