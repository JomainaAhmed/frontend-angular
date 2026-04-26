import { AbstractControl } from "@angular/forms";

export function UsernameValidator(controls: AbstractControl) {
    if (controls.value.toLowerCase() === "username") {
        return { "username": true };
    }
    return null;
}