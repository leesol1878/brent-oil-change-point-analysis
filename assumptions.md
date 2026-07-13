\# Assumptions and Limitations



\## Key Assumptions



\### Data Assumptions

1\. Daily closing prices accurately represent market conditions

2\. The dataset contains all relevant price information

3\. No systematic errors in the recorded prices



\### Event Assumptions

1\. Each event has a single identifiable start date

2\. Events are independent (though they may overlap in reality)

3\. The 12 selected events are the most significant for oil prices



\### Modeling Assumptions

1\. Log returns are appropriate for modeling price changes

2\. A single change point is sufficient for detecting structural breaks

3\. The error terms are normally distributed

4\. The change point occurs at a single point in time



\## Limitations



\### Statistical Limitations

1\. \*\*Correlation vs. Causation\*\*: We can detect statistical associations but cannot prove that events caused price changes

2\. \*\*Overlapping Events\*\*: Multiple events may occur simultaneously, making attribution difficult

3\. \*\*Lag Effects\*\*: Events may have delayed impacts not captured in the model

4\. \*\*Single Change Point\*\*: The model only detects one change point at a time



\### Data Limitations

1\. \*\*Data Source\*\*: Only one data source is used

2\. \*\*Frequency\*\*: Daily data may contain noise

3\. \*\*Missing Factors\*\*: GDP, inflation rates, exchange rates are not included

4\. \*\*Event Selection\*\*: Only 12 events are considered



\### Practical Limitations

1\. \*\*Generalizability\*\*: Findings may not apply to other commodities

2\. \*\*Time Period\*\*: Results are specific to 1987-2022

3\. \*\*Market Changes\*\*: Oil market dynamics may have changed over time



\## Mitigation Strategies

1\. Use log returns (stationary) instead of raw prices

2\. Compare detected change points with event dates

3\. Provide probabilistic statements (confidence intervals)

4\. Acknowledge limitations in final report

