export function useAppFormatter() {
    // Formats a date string or Date object into the pattern: "Apr 03, 2026, 09:43 PM"

    function formatDate(value: string | Date | undefined | null) {
        if (!value) return '-'

        const date = typeof value === 'string' ? new Date(value) : value
        if (isNaN(date.getTime())) return '-'

        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).format(date)
    }

    return {
        formatDate
    }
}
