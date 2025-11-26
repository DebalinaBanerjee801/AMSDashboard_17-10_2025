import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import * as cornerstone from 'cornerstone-core';
import * as dicomParser from 'dicom-parser';
import * as cornerstoneWADOImageLoader from 'cornerstone-wado-image-loader';
import * as cornerstoneTools from 'cornerstone-tools';

import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-dicom-viewer',
  templateUrl: './dicom-viewer.component.html',
  styleUrls: ['./dicom-viewer.component.css']
})
export class DicomViewerComponent implements AfterViewInit {
  @ViewChild('dicomElement', { static: false }) dicomElement!: ElementRef;

  constructor(private route: ActivatedRoute) { }

  dicomId: number = 1;
  private apiUrl = environment.apiUrl;

  ngAfterViewInit(): void {
    this.route.queryParams.subscribe(params => {
      const barcode = params['barcode'];
      const hospitalCode = params['hospital_code'];
      const patientId = params['patient_id'];
      const fileName = params['file_name'];

      if (!barcode || !hospitalCode) {
        console.error('Missing one or more query parameters');
        return;
      }

      const imageUrl = `${this.apiUrl}/dicom/file?barcode=${barcode}&hospital_code=${hospitalCode}&patient_id=${patientId}&file_name=${fileName}`;
      this.loadDicomImage(imageUrl);
    });

  }

  loadDicomImage(url: string) {
    cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
    cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

    cornerstoneTools.init();

    const element = this.dicomElement.nativeElement;
    cornerstone.enable(element);

    const imageId = `wadouri:${url}`;
    cornerstone.loadAndCacheImage(imageId).then(image => {
      cornerstone.displayImage(element, image);
      // Add tools if needed
    }).catch(err => {
      console.error('Failed to load DICOM:', err);
    });
  }

  // ngAfterViewInit(): void {
  //   // Configure loaders
  //   cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
  //   cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

  //   cornerstoneTools.init();

  //   const element = this.dicomElement.nativeElement;
  //   cornerstone.enable(element);

  //   const imageId = `wadouri:${this.apiUrl}/dicom/file/${this.dicomId}`;

  //   cornerstone.loadImage(imageId).then(image => {
  //     cornerstone.displayImage(element, image);

  //     // Create stack (even for single image)
  //     const stack = {
  //       currentImageIdIndex: 0,
  //       imageIds: [imageId]
  //     };
  //     cornerstoneTools.addStackStateManager(element, ['stack']);
  //     cornerstoneTools.addToolState(element, 'stack', stack);

  //     // Add tools
  //     cornerstoneTools.addTool(cornerstoneTools.PanTool);
  //     cornerstoneTools.addTool(cornerstoneTools.ZoomTool);
  //     cornerstoneTools.addTool(cornerstoneTools.ZoomMouseWheelTool);
  //     cornerstoneTools.addTool(cornerstoneTools.StackScrollMouseWheelTool);

  //     // Activate tools
  //     cornerstoneTools.setToolActive('Pan', { mouseButtonMask: 1 });            // left click
  //     cornerstoneTools.setToolActive('ZoomTool', { mouseButtonMask: 2 });        // middle click
  //     cornerstoneTools.setToolActive('ZoomMouseWheel', {});                      // mouse wheel
  //     cornerstoneTools.setToolActive('StackScrollMouseWheel', {});               // wheel scroll pages
  //   });
  // }


}
