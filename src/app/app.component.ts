import { Component, inject } from '@angular/core';
import { LoaderService } from './shared/service/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'movie4';

   isLoadeng : boolean = false;
  private _loaderService = inject(LoaderService);

  ngOnInit(): void {
    this._loaderService.loadingStatus
    .subscribe(flag => {
      this.isLoadeng = flag
    })
  }
}
