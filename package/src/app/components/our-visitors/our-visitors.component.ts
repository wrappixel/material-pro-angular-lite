import { Component } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';
import { MaterialModule } from 'src/app/material.module';

export type ourvisitorChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'responsive'
    | 'labels'
    | 'tooltip'
    | 'legend'
    | 'colors'
    | 'stroke'
    | 'dataLabels'
    | 'plotOptions'
  >
>;

@Component({
  selector: 'app-our-visitors',
  imports: [ChartComponent, MaterialModule, TablerIconComponent],
  templateUrl: './our-visitors.component.html',
})
export class AppSalesOurVisitorsComponent {
  readonly ourvisitorChart: ourvisitorChart = {
    series: [45, 15, 27, 18],
    chart: {
      type: 'donut',
      fontFamily: 'Poppins,sans-serif',
      height: 253,
    },
    plotOptions: {
      pie: {
        donut: {
          size: '85%',
          background: 'transparent',
        },
      },
    },
    tooltip: {
      fillSeriesColor: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 0,
    },
    legend: {
      show: false,
    },
    labels: ['Mobile', 'Tablet', 'Desktop', 'Other'],
    colors: ['#1e88e5', '#26c6da', '#745af2', '#eceff1'],
    responsive: [{ breakpoint: 480, options: { chart: { height: 230 } } }],
  };
}
