export function getDaysLeft(deadline) {
    const currentDate = new Date();
    const deadlineDate = new Date(deadline);

    const difference = deadlineDate.getTime() - currentDate.getTime();

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    const daysLeft = Math.ceil(difference / millisecondsPerDay);

    return Math.max(0, daysLeft);
}

export function getProgressPercent(amountRaised, goalAmount) {
    if (goalAmount <= 0) {
        return 0;
    }

    return Math.round((amountRaised / goalAmount) * 100);
}