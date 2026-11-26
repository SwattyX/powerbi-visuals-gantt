import powerbi from "powerbi-visuals-api";
import ValidatorType = powerbi.visuals.ValidatorType;

import { ColorHelper } from "powerbi-visuals-utils-colorutils";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
import Group = formattingSettings.Group;
import CompositeCard = formattingSettings.CompositeCard;
import ColorPicker = formattingSettings.ColorPicker;
import FontControl = formattingSettings.FontControl;
import FontPicker = formattingSettings.FontPicker;
import ItemDropdown = formattingSettings.ItemDropdown;
import NumUpDown = formattingSettings.NumUpDown;
import ToggleSwitch = formattingSettings.ToggleSwitch;

import { referenceLineTypes } from "../enumOptions";
import { ISetHighContrastMode } from "./interfaces/ISetHighContrastMode";
import { FontSizeSettings } from "./baseFontCard";

export class ReferenceLineCardSettings extends CompositeCard implements ISetHighContrastMode {
    public lineColor = new ColorPicker({
        name: "lineColor",
        displayNameKey: "Visual_Color",
        value: { value: "#cc0000" },
    });

    public lineWidth = new NumUpDown({
        name: "lineWidth",
        displayNameKey: "Visual_Width",
        value: 2,
        options: {
            minValue: { value: 1, type: ValidatorType.Min },
            maxValue: { value: 10, type: ValidatorType.Max },
        },
    });

    public lineType = new ItemDropdown({
        name: "lineType",
        displayNameKey: "Visual_Type",
        items: referenceLineTypes,
        value: referenceLineTypes[0],
    });

    public lineGroup = new Group({
        name: "referenceLineGroup",
        displayNameKey: "Visual_Line",
        slices: [this.lineColor, this.lineWidth, this.lineType],
    });

    public fontSize = new NumUpDown({
        name: "fontSize",
        displayNameKey: "Visual_FontSize",
        value: 12,
        options: {
            minValue: { value: FontSizeSettings.MinFontSize, type: ValidatorType.Min },
            maxValue: { value: FontSizeSettings.MaxFontSize, type: ValidatorType.Max },
        },
    });

    public fontFamily = new FontPicker({
        name: "fontFamily",
        value: "'Segoe UI', wf_segoe-ui_normal, helvetica, arial, sans-serif",
    });

    public bold = new ToggleSwitch({
        name: "bold",
        value: false,
    });

    public italic = new ToggleSwitch({
        name: "italic",
        value: false,
    });

    public underline = new ToggleSwitch({
        name: "underline",
        value: false,
    });

    public font = new FontControl({
        name: "font",
        displayNameKey: "Visual_Font",
        fontSize: this.fontSize,
        fontFamily: this.fontFamily,
        bold: this.bold,
        italic: this.italic,
        underline: this.underline,
    });

    public labelColor = new ColorPicker({
        name: "labelColor",
        displayNameKey: "Visual_Color",
        value: { value: "#cc0000" },
    });

    public labelGroup = new Group({
        name: "referenceLabelGroup",
        displayNameKey: "Visual_ReferenceLabel",
        slices: [this.font, this.labelColor],
    });

    public name: string = "referenceLine";
    public displayNameKey: string = "Visual_ReferenceLine";
    public groups: Group[] = [this.lineGroup, this.labelGroup];

    public setHighContrastMode(colorHelper: ColorHelper): void {
        const isHighContrast = colorHelper.isHighContrast;

        [this.lineColor, this.labelColor].forEach(slice => {
            slice.value.value = colorHelper.getHighContrastColor("foreground", slice.value.value);
            slice.visible = !isHighContrast;
        });
    }
}
