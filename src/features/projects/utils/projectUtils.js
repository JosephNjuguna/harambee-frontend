
export function getDaysLeft(deadline) {
    if (!deadline) {
        return 0;
    }

    const deadlineDate = new Date(deadline);

    if (Number.isNaN(deadlineDate.getTime())) {
        return 0;
    }

    const today = new Date();

    const difference = deadlineDate.getTime() - today.getTime();

    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return Math.max(0, days);
}

export function getProgressPercent(amountRaised, goalAmount) {
    if (goalAmount <= 0) {
        return 0;
    }

    return Math.round((amountRaised / goalAmount) * 100);
}