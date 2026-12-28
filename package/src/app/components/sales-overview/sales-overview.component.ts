import { Component } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';
import { MaterialModule } from 'src/app/material.module';

export type salesChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'dataLabels'
    | 'plotOptions'
    | 'yaxis'
    | 'xaxis'
    | 'fill'
    | 'tooltip'
    | 'stroke'
    | 'legend'
    | 'grid'
    | 'responsive'
  >
>;

@Component({
  selector: 'app-sales-overview',
  imports: [ChartComponent, TablerIconComponent, MaterialModule],
  templateUrl: './sales-overview.component.html',
})
export class AppSalesOverviewComponent {
  readonly salesChart: salesChart = {

    series: [
      {
        name: "Pixel",
        data: [9, 5, 3, 7, 5, 10, 3],
        color: 'var(--mat-sys-primary)',
      },
      {
        name: "Ample",
        data: [6, 3, 9, 5, 4, 6, 4],
        color: 'var(--mat-sys-secondary)',
      },
    ],
    chart: {
      fontFamily: "inherit",
      type: "bar",
      height: 330,
      foreColor: "#adb0bb",
      offsetY: 10,
      offsetX: -15,
      toolbar: {
        show: false,
      },

    },
    grid: {
      show: true,
      strokeDashArray: 3,
      borderColor: "rgba(0,0,0,.1)",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "30%",
          borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 5,
      colors: ["transparent"],
    },
    xaxis: {
      type: "category",
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      labels: {
        style: {
          colors: "#a1aab2",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#a1aab2",
        },
      },
    },
    fill: {
      opacity: 1,
      colors: ["#1B84FF", "#43CED7"],
    },
    tooltip: {
      theme: "dark",
    },
    legend: {
      show: false,
    },
    responsive: [
      {
        breakpoint: 767,
        options: {
          stroke: {
            show: false,
            width: 5,
            colors: ["transparent"],
          },
        },
      },
    ],
  };
}
