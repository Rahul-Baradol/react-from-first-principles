type StateUpdate = {
    newState: any;
    targetHTMLElementId: string;
}

let poolOfStateUpdates: StateUpdate[] = [];

export function useState(targetHTMLElementId: string) {
    let initialState: any = undefined;

    return {
        getState: () => initialState,
        setState: (newState: any) => {
            initialState = newState;
            poolOfStateUpdates.push({ newState, targetHTMLElementId });
        }
    }
}

export function updateDOM() {
    poolOfStateUpdates.forEach(({ newState, targetHTMLElementId }) => {
        const element = document.getElementById(targetHTMLElementId);
        if (element) {
            element.innerHTML = newState;
        }
    });
}