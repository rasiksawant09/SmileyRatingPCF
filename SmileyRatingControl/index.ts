/// <reference types="powerapps-component-framework" />
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { SmileyRating, ISmileyRatingProps } from "./components/SmileyRating";
import * as React from "react";

export class SmileyRatingControl implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private _context: ComponentFramework.Context<IInputs>;
    private _currentValue: number | undefined;
    private _ratingStyle: number | undefined;
    private _lowerBound: number | undefined;
    private _upperBound: number | undefined;
    private _emojiValues: string | undefined;

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this._context = context;
        this._currentValue = context.parameters.ratingValue.raw ?? undefined;
        this._ratingStyle = context.parameters.ratingStyle.raw ?? undefined;
        this._lowerBound = context.parameters.lowerBound.raw ?? undefined;
        this._upperBound = context.parameters.upperBound.raw ?? undefined;
        this._emojiValues = context.parameters.emojiValues.raw ?? undefined;
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     * @returns ReactElement root react element for the control
     */
    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const props: ISmileyRatingProps = {
            ratingValue: context.parameters.ratingValue.raw ?? undefined,
            ratingStyle: context.parameters.ratingStyle.raw ?? undefined,
            lowerBound: context.parameters.lowerBound.raw ?? undefined,
            upperBound: context.parameters.upperBound.raw ?? undefined,
            emojiValues: context.parameters.emojiValues.raw ?? undefined,
            isReadOnly: context.mode.isControlDisabled ?? false,
            onChange: (value: number) => {
                this._currentValue = value;
                this.notifyOutputChanged();
            }

        }
        return React.createElement(
            SmileyRating, props
        );
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return { ratingValue: this._currentValue };
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
