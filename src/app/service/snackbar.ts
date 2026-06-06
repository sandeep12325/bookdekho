import { Injectable, Provider } from "@angular/core";
import { MatSnackBar } from '@angular/material/snack-bar';


@Injectable({
    providedIn: 'root'
})

export class Snackbar {
    constructor(private snackbar: MatSnackBar) { }

    openSnack(message: string, type: 'success' | 'error') {
        this.snackbar.open(message, 'close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: [`${type}-snackbar`]
        })
    }

}