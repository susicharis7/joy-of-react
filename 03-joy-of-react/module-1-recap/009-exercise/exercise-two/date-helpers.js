// Turns an ISO date string into something like "March 14th at 11:09 AM".
// Uses the viewer's local timezone.

function getOrdinalSuffix(day) {
    if (day >= 11 && day <= 13) {
        return 'th';
    }

    switch (day % 10) {
        case 1:
            return 'st';
        case 2:
            return 'nd';
        case 3:
            return 'rd';
        default:
            return 'th';
    }
}

export function formatDate(isoString) {
    const date = new Date(isoString);

    const month = date.toLocaleString('en-US', { month: 'long' });
    const day = date.getDate();
    const time = date.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
    });

    return `${month} ${day}${getOrdinalSuffix(day)} at ${time}`;
}
