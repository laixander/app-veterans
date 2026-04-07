export default function useUiConfig() {
    const uiTable = {
        th: 'px-4 sm:px-6',
        td: 'px-4 sm:px-6 font-medium text-muted-800'
    }

    const uiModal = {
        content: 'w-full sm:max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-2xl overflow-hidden',
        overlay: 'backdrop-blur-sm bg-neutral-900/50',
        transition: {
            enter: 'transition duration-300 ease-out',
            enterFrom: 'opacity-0 scale-95',
            enterTo: 'opacity-100 scale-100',
            leave: 'transition duration-200 ease-in',
            leaveFrom: 'opacity-100 scale-100',
            leaveTo: 'opacity-0 scale-95'
        }
    }

    const uiSlideover = {
        content: 'w-full max-w-md bg-white dark:bg-neutral-900 border-l border-neutral-200 dark:border-neutral-800 shadow-2xl',
        overlay: 'backdrop-blur-sm bg-neutral-900/40'
    }

    const uiCard = {
        header: 'px-4 sm:px-6 py-4',
        body: 'px-4 sm:px-6 py-5',
        footer: 'px-4 sm:px-6 py-4'
    }

    const uiCardTable = {
        body: 'p-0 sm:p-0',
    }

    const uiNavigation = {
        root: 'gap-2',
        label: 'text-default uppercase tracking-widest py-2',
        link: 'p-2 gap-2 rounded-lg transition-colors'
    }

    const uiDashboardSidebar = {
        root: 'w-auto divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-neutral-900/50'
    }

    const uiButton = {
        base: 'transition-all duration-200 active:scale-[0.98]'
    }

    const uiPageHeader = {
        root: 'py-0 border-0',
        title: 'text-lg sm:text-lg font-bold text-default',
        description: 'text-sm text-muted mt-0'
    }

    return {
        uiTable,
        uiModal,
        uiSlideover,
        uiCard,
        uiCardTable,
        uiButton,
        uiNavigation,
        uiDashboardSidebar,
        uiPageHeader
    }
}
