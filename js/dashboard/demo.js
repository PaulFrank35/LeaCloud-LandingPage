type = ['primary', 'info', 'success', 'warning', 'danger'];

demo = {
    initPickColor: function () {
        $('.pick-class-label').click(function () {
            var new_class = $(this).attr('new-class');
            var old_class = $('#display-buttons').attr('data-class');
            var display_div = $('#display-buttons');
            if (display_div.length) {
                var display_buttons = display_div.find('.btn');
                display_buttons.removeClass(old_class);
                display_buttons.addClass(new_class);
                display_div.attr('data-class', new_class);
            }
        });
    },

    initDocChart: function () {
        chartColor = "#FFFFFF";

        // General configuration for the charts with Line gradientStroke
        gradientChartOptionsConfiguration = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },
            tooltips: {
                bodySpacing: 4,
                mode: "nearest",
                intersect: 0,
                position: "nearest",
                xPadding: 10,
                yPadding: 10,
                caretPadding: 10
            },
            responsive: true,
            scales: {
                yAxes: [{
                    display: 0,
                    gridLines: 0,
                    ticks: {
                        display: false
                    },
                    gridLines: {
                        zeroLineColor: "transparent",
                        drawTicks: false,
                        display: false,
                        drawBorder: false
                    }
        }],
                xAxes: [{
                    display: 0,
                    gridLines: 0,
                    ticks: {
                        display: false
                    },
                    gridLines: {
                        zeroLineColor: "transparent",
                        drawTicks: false,
                        display: false,
                        drawBorder: false
                    }
        }]
            },
            layout: {
                padding: {
                    left: 0,
                    right: 0,
                    top: 15,
                    bottom: 15
                }
            }
        };

        ctx = document.getElementById('lineChartExample').getContext("2d");

        gradientStroke = ctx.createLinearGradient(500, 0, 100, 0);
        gradientStroke.addColorStop(0, '#80b6f4');
        gradientStroke.addColorStop(1, chartColor);

        gradientFill = ctx.createLinearGradient(0, 170, 0, 50);
        gradientFill.addColorStop(0, "rgba(128, 182, 244, 0)");
        gradientFill.addColorStop(1, "rgba(249, 99, 59, 0.40)");

        myChart = new Chart(ctx, {
            type: 'line',
            responsive: true,
            data: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                datasets: [{
                    label: "Active Users",
                    borderColor: "#f96332",
                    pointBorderColor: "#FFF",
                    pointBackgroundColor: "#f96332",
                    pointBorderWidth: 2,
                    pointHoverRadius: 4,
                    pointHoverBorderWidth: 1,
                    pointRadius: 4,
                    fill: true,
                    backgroundColor: gradientFill,
                    borderWidth: 2,
                    data: [542, 480, 430, 550, 530, 453, 380, 434, 568, 610, 700, 630]
        }]
            },
            options: gradientChartOptionsConfiguration
        });
    },








    initDashboardPageCharts: function () {

        gradientChartOptionsConfigurationWithTooltipBlue = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },

            tooltips: {
                backgroundColor: 'rgb(65, 21, 149)',
                titleFontColor: 'white',
                bodyFontColor: 'white',
                bodySpacing: 4,
                xPadding: 12,
                yPadding: 10,
                mode: "nearest",
                intersect: 0,
                position: "nearest"
            },
            responsive: true,
            scales: {
                yAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.0)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        suggestedMin: 60,
                        suggestedMax: 125,
                        padding: 0,
                        fontColor: "#2380f7"
                    }
        }],

                xAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        padding: 0,
                        fontColor: "#2380f7"
                    }
        }]
            }
        };

        gradientChartOptionsConfigurationWithTooltipPurple = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },

            tooltips: {
                backgroundColor: '#ff6a7b',
                titleFontColor: 'white',
                bodyFontColor: 'white',
                bodySpacing: 4,
                xPadding: 12,
                yPadding: 10,
                mode: "nearest",
                intersect: 0,
                position: "nearest"
            },
            responsive: true,
            scales: {
                yAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.0)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        suggestedMin: 60,
                        suggestedMax: 125,
                        padding: 0,
                        fontColor: "#ff6a7b"
                    }
        }],

                xAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(225,78,202,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        padding: 0,
                        fontColor: "#ff6a7b"
                    }
        }]
            }
        };

        gradientChartOptionsConfigurationWithTooltipOrange = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },

            tooltips: {
                backgroundColor: '#f5f5f5',
                titleFontColor: '#333',
                bodyFontColor: '#666',
                bodySpacing: 4,
                xPadding: 12,
                mode: "nearest",
                intersect: 0,
                position: "nearest"
            },
            responsive: true,
            scales: {
                yAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.0)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        suggestedMin: 50,
                        suggestedMax: 110,
                        padding: 20,
                        fontColor: "#ff8a76"
                    }
        }],

                xAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(220,53,69,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        padding: 20,
                        fontColor: "#ff8a76"
                    }
        }]
            }
        };

        gradientChartOptionsConfigurationWithTooltipGreen = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },

            tooltips: {
                backgroundColor: '#f5f5f5',
                titleFontColor: '#333',
                bodyFontColor: '#666',
                bodySpacing: 4,
                xPadding: 12,
                mode: "nearest",
                intersect: 0,
                position: "nearest"
            },
            responsive: true,
            scales: {
                yAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.0)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        suggestedMin: 50,
                        suggestedMax: 125,
                        padding: 20,
                        fontColor: "#9e9e9e"
                    }
        }],

                xAxes: [{
                    barPercentage: 1.6,
                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(0,242,195,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        padding: 20,
                        fontColor: "#9e9e9e"
                    }
        }]
            }
        };


        gradientBarChartConfiguration = {
            maintainAspectRatio: false,
            legend: {
                display: false
            },

            tooltips: {
                backgroundColor: '#f5f5f5',
                titleFontColor: '#333',
                bodyFontColor: '#666',
                bodySpacing: 4,
                xPadding: 12,
                mode: "nearest",
                intersect: 0,
                position: "nearest"
            },
            responsive: true,
            scales: {
                yAxes: [{

                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        suggestedMin: 60,
                        suggestedMax: 120,
                        padding: 20,
                        fontColor: "#9e9e9e"
                    }
        }],

                xAxes: [{

                    gridLines: {
                        drawBorder: false,
                        color: 'rgba(29,140,248,0.1)',
                        zeroLineColor: "transparent",
                    },
                    ticks: {
                        padding: 20,
                        fontColor: "#9e9e9e"
                    }
        }]
            }
        };









        var chart_labels = ['24-01', '01-02', '02-03', '03-04', '04-05', '05-06', '07-08', '08-09', '09-10', '10-11', '11-12', '12-13', '13-14', '14-15', '15-16', '16-17', '17-18', '18-19', '19-20', '20-21', '21-22', '22-23', '23-24'];
        var chart_labels_7 = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        var chart_labels_30 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'];
        var chart_data = [100, 70, 90, 70, 85, 60, 75, 60, 90, 80, 110, 140, 130, 90, 30, 10, 30, 40, 65, 80, 100, 15, 70, 80];


        var ctx = document.getElementById("chartBig1").getContext('2d');

        var gradientStroke = ctx.createLinearGradient(0, 230, 0, 50);

        gradientStroke.addColorStop(1, 'rgba(255, 106, 123, 0.7)');
        gradientStroke.addColorStop(0.6, 'rgba(255, 106, 123, 0.35)');
        gradientStroke.addColorStop(0.3, 'rgba(255, 106, 123, 0)'); //purple colors
        var config = {
            type: 'line',
            data: {
                labels: chart_labels,
                datasets: [{
                    label: "Unique Visitors",
                    fill: true,
                    backgroundColor: gradientStroke,
                    borderColor: '#ff6a7b',
                    borderWidth: 1.5,
                    borderDash: [],
                    borderDashOffset: 0.0,
                    pointBackgroundColor: '#ff6a7b',
                    pointBorderColor: 'rgba(255,255,255,0)',
                    pointHoverBackgroundColor: '#621cff',
                    pointBorderWidth: 20,
                    pointHoverRadius: 4,
                    pointHoverBorderWidth: 15,
                    pointRadius: 4,
                    data: chart_data,
        }]
            },
            options: gradientChartOptionsConfigurationWithTooltipPurple
        };
        var myChartData = new Chart(ctx, config);









        var chart_data_ttx = [100, 70, 200, 70, 85, 60, 75, 60, 90, 300, 110, 140, 130, 90, 30, 500, 30, 50, 65, 10, 150, 15, 70, 300];

        var ttx = document.getElementById("chartBig2").getContext('2d');

        var gradientStroke = ttx.createLinearGradient(0, 230, 0, 50);

        gradientStroke.addColorStop(1, 'rgba(65, 21, 149, 0.7)');
        gradientStroke.addColorStop(0.6, 'rgba(65, 21, 149, 0.35)');
        gradientStroke.addColorStop(0.3, 'rgba(65, 21, 149, 0)'); //purple colors
        var config = {
            type: 'line',
            data: {
                labels: chart_labels,
                datasets: [{
                    label: "Total Requests",
                    fill: true,
                    backgroundColor: gradientStroke,
                    borderColor: '#7d4cea',
                    borderWidth: 1.5,
                    borderDash: [],
                    borderDashOffset: 0.0,
                    pointBackgroundColor: '#7d4cea',
                    pointBorderColor: 'rgba(255, 255, 255, 0)',
                    pointHoverBackgroundColor: '#d346b1',
                    pointBorderWidth: 20,
                    pointHoverRadius: 4,
                    pointHoverBorderWidth: 15,
                    pointRadius: 4,
                    data: chart_data_ttx,
        }]
            },
            options: gradientChartOptionsConfigurationWithTooltipBlue
        };
        var myChartData_2 = new Chart(ttx, config);




        $("#0").click(function () {
            var data = myChartData.config.data;
            var data_2 = myChartData_2.config.data;
            data.datasets[0].data = chart_data;
            data_2.datasets[0].data = chart_data_ttx;
            data.labels = chart_labels;
            data_2.labels = chart_labels;
            myChartData.update();
            myChartData_2.update();
        });

        $("#1").click(function () {
            var chart_data = [10, 30, 50, 140, 55, 5, 80];
            var chart_data_2 = [10, 150, 50, 80, 155, 15, 190];
            var data = myChartData.config.data;
            var data_2 = myChartData_2.config.data;
            data.datasets[0].data = chart_data;
            data_2.datasets[0].data = chart_data_2;
            data.labels = chart_labels_7;
            data_2.labels = chart_labels_7;
            myChartData.update();
            myChartData_2.update();
        });

        $("#2").click(function () {
            var chart_data = [100, 70, 90, 70, 85, 60, 75, 60, 90, 80, 50, 140, 10, 90, 30, 10, 15, 40, 65, 180, 100, 15, 70, 80, 78, 45, 60, 190, 78, 90];
            var chart_data_30 = [100, 70, 90, 70, 310, 60, 75, 300, 90, 10, 50, 20, 5, 300, 100, 20, 15, 40, 65, 10, 100, 15, 70, 250, 78, 45, 20, 190, 78, 20];
            var data = myChartData.config.data;
            var data_2 = myChartData_2.config.data;
            data.datasets[0].data = chart_data;
            data_2.datasets[0].data = chart_data_30;
            data.labels = chart_labels_30;
            data_2.labels = chart_labels_30;
            myChartData.update();
            myChartData_2.update();
        });









    },



};
