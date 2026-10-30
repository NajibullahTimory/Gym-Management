const MEMBERS_KEY = "gym_members";


export function saveMembers(members) {
  localStorage.setItem(
    MEMBERS_KEY,
    JSON.stringify(members)
  );
}


export function getMembers() {

  const data = localStorage.getItem(MEMBERS_KEY);

  return data ? JSON.parse(data) : [];

}


export function addMember(member) {

  const members = getMembers();

  const updatedMembers = [
    ...members,
    member
  ];

  saveMembers(updatedMembers);

  return updatedMembers;
}



export function deleteMember(id) {

  const members = getMembers();

  const updatedMembers = members.filter(
    (member) => member.id !== id
  );

  saveMembers(updatedMembers);

  return updatedMembers;

}
export function updateMember(updatedMember) {

  const members = getMembers();

  const updatedMembers = members.map((member) =>
    member.id === updatedMember.id
      ? updatedMember
      : member
  );

  saveMembers(updatedMembers);

  return updatedMembers;
}

// ================= Payments =================

export function getPayments() {
  const data = localStorage.getItem("payments");
  return data ? JSON.parse(data) : [];
}

export function addPayment(payment) {
  const payments = getPayments();

  payments.push(payment);

  localStorage.setItem(
    "payments",
    JSON.stringify(payments)
  );

  return payments;
}

export function deletePayment(id) {
  const payments = getPayments().filter(
    (payment) => payment.id !== id
  );

  localStorage.setItem(
    "payments",
    JSON.stringify(payments)
  );

  return payments;
}

export function updatePayment(updatedPayment) {
  const payments = getPayments().map((payment) =>
    payment.id === updatedPayment.id
      ? updatedPayment
      : payment
  );

  localStorage.setItem(
    "payments",
    JSON.stringify(payments)
  );

  return payments;
}

const EXPENSES_KEY = "gym_expenses";

export function getExpenses() {
  const data = localStorage.getItem(EXPENSES_KEY);
  return data ? JSON.parse(data) : [];
}

export function addExpense(expense) {
  const expenses = getExpenses();

  const updatedExpenses = [
    ...expenses,
    expense,
  ];

  localStorage.setItem(
    EXPENSES_KEY,
    JSON.stringify(updatedExpenses)
  );

  return updatedExpenses;
}

export function deleteExpense(id) {
  const expenses = getExpenses();

  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  );

  localStorage.setItem(
    EXPENSES_KEY,
    JSON.stringify(updatedExpenses)
  );

  return updatedExpenses;
}

export function updateExpense(updatedExpense) {
  const expenses = getExpenses();

  const updatedExpenses = expenses.map(
    (expense) =>
      expense.id === updatedExpense.id
        ? updatedExpense
        : expense
  );

  localStorage.setItem(
    EXPENSES_KEY,
    JSON.stringify(updatedExpenses)
  );

  return updatedExpenses;
}

const PLANS_KEY = "gym_membership_plans"; export function getMembershipPlans() { const data = localStorage.getItem(PLANS_KEY); return data ? JSON.parse(data) : []; } export function addMembershipPlan(plan) { const plans = getMembershipPlans(); const updatedPlans = [...plans, plan,]; localStorage.setItem(PLANS_KEY, JSON.stringify(updatedPlans)); return updatedPlans; } export function deleteMembershipPlan(id) { const plans = getMembershipPlans(); const updatedPlans = plans.filter((plan) => plan.id !== id); localStorage.setItem(PLANS_KEY, JSON.stringify(updatedPlans)); return updatedPlans; } export function updateMembershipPlan(updatedPlan) { const plans = getMembershipPlans(); const updatedPlans = plans.map((plan) => plan.id === updatedPlan.id ? updatedPlan : plan); localStorage.setItem(PLANS_KEY, JSON.stringify(updatedPlans)); return updatedPlans; }