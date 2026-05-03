type DOMUpdate = {
    newState: any;
    targetHTMLElementId: string;
}

type Effect = {
    effectFn: () => void;
    dependentStateIds: number[];
}

let poolOfDOMUpdates: DOMUpdate[] = [];
let poolOfEffects: Effect[] = [];

export function useState(targetHTMLElementId: string) {
    console.log("useState called on " + targetHTMLElementId);

    let stateId: number = Math.floor(Math.random() * 1000000);
    let initialState: any = undefined;

    return {
        stateId: stateId,
        getState: () => initialState,
        setState: (newState: any) => {
            initialState = newState;
            poolOfDOMUpdates.push({ newState, targetHTMLElementId });
            poolOfEffects.forEach(({ effectFn, dependentStateIds }) => {
                console.log("Checking effects for stateId: " + stateId);
                if (dependentStateIds.includes(stateId)) {
                    console.log("Triggering effect for stateId: " + stateId);
                    effectFn();
                }
            });
        }
    }
}

export function useEffect(effectFn: () => void, dependentStateIds: number[]) {
    console.log("useEffect called with stateIds: " + dependentStateIds.join(", "));
    poolOfEffects.push({ effectFn, dependentStateIds });
}

export function updateDOM() {
    console.log("Checking DOM updates...");
    let didDOMUpdate = false;

    poolOfDOMUpdates.forEach(({ newState, targetHTMLElementId }) => {
        const element = document.getElementById(targetHTMLElementId);
        if (element) {
            if (!didDOMUpdate) {
                console.log("DOM updates available.");
                didDOMUpdate = true;
            }
            console.log("Updating element with ID: " + targetHTMLElementId);
            
            element.innerHTML = newState;
        }
    });

    if (didDOMUpdate) {
        console.log("DOM update complete. Clearing update pool.");
    } else {
        console.log("No DOM updates were made.");
    }

    poolOfDOMUpdates = [];
}