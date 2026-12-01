import powerbi from "powerbi-visuals-api";
import ValidatorType = powerbi.visuals.ValidatorType;

import { ColorHelper } from "powerbi-visuals-utils-colorutils";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
import Card = formattingSettings.SimpleCard;
import Slice = formattingSettings.Slice;
import ColorPicker = formattingSettings.ColorPicker;
import FontControl = formattingSettings.FontControl;
import FontPicker = formattingSettings.FontPicker;
import NumUpDown = formattingSettings.NumUpDown;
import TextInput = formattingSettings.TextInput;
import ToggleSwitch = formattingSettings.ToggleSwitch;

import { ISetHighContrastMode } from "./interfaces/ISetHighContrastMode";
import { FontSizeSettings } from "./baseFontCard";

export class TotalDaysCardSettings extends Card implements ISetHighContrastMode {
    public show = new ToggleSwitch({
        name: "show",
        displayNameKey: "Visual_Show",
        value: false,
    });

    public text = new TextInput({
        name: "text",
        displayNameKey: "Visual_TotalDays_Text",
        placeholder: "",
        value: "Total days:",
    });

    public showDates = new ToggleSwitch({
        name: "showDates",
        displayNameKey: "Visual_TotalDays_ShowDates",
        value: false,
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
        value: true,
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

    public color = new ColorPicker({
        name: "color",
        displayNameKey: "Visual_Color",
        value: { value: "#000000" },
    });

    public name: string = "totalDays";
    public displayNameKey: string = "Visual_TotalDays";
    public topLevelSlice: ToggleSwitch = this.show;
    public slices: Slice[] = [this.text, this.showDates, this.font, this.color];

    public setHighContrastMode(colorHelper: ColorHelper): void {
        this.color.value.value = colorHelper.getHighContrastColor("foreground", this.color.value.value);
        this.color.visible = !colorHelper.isHighContrast;
    }
}
