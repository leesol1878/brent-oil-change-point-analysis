\# Brent Oil Price Analysis Plan



\## 1. Project Overview

Analyzing Brent oil prices (1987-2022) to identify structural breaks associated with major geopolitical and economic events.



\## 2. Data Description

\- \*\*Source\*\*: Brent oil prices from May 1987 to November 2022

\- \*\*Rows\*\*: 9,011 daily observations

\- \*\*Variables\*\*: Date, Price (USD/barrel)

\- \*\*Missing values\*\*: None



\## 3. Exploratory Data Analysis (Completed)

\- \*\*Price range\*\*: $9.10 - $143.95

\- \*\*Mean price\*\*: $48.42

\- \*\*Stationarity\*\*: Raw prices are non-stationary; log returns are stationary

\- \*\*Volatility\*\*: Volatility clustering observed during crisis periods



\## 4. Events Dataset (12 Events)

Compiled major geopolitical events, OPEC decisions, and economic shocks:

1\. Gulf War (1990) - Conflict

2\. Asian Financial Crisis (1997) - Economic

3\. 9/11 Attacks (2001) - Terrorism

4\. Iraq War (2003) - Conflict

5\. Hurricane Katrina (2005) - Natural Disaster

6\. Global Financial Crisis (2008) - Economic

7\. Arab Spring (2010) - Political

8\. Iran Sanctions (2012) - Sanctions

9\. Oil Price Crash (2014) - Supply

10\. OPEC Production Cut (2016) - Supply

11\. COVID-19 Pandemic (2020) - Demand Shock

12\. Russia-Ukraine War (2022) - Conflict



\## 5. Modeling Approach

\*\*Bayesian Change Point Detection (PyMC)\*\*

\- Model: Single change point in log returns

\- Prior: Uniform prior for change point location

\- Likelihood: Normal distribution

\- Inference: MCMC sampling



\*\*Model Parameters:\*\*

\- τ (tau): Change point location

\- μ₁: Mean log return before change

\- μ₂: Mean log return after change

\- σ: Standard deviation



\## 6. Expected Outputs

\- Posterior distribution of change point (τ)

\- Credible intervals for μ₁ and μ₂

\- Quantified impact: magnitude and direction of price changes

\- Association of change points with researched events



\## 7. Assumptions and Limitations

\*\*Assumptions:\*\*

\- Daily closing prices accurately reflect market conditions

\- Events have a single identifiable start date

\- Log returns are appropriate for modeling



\*\*Limitations:\*\*

\- Correlation does not imply causation

\- Multiple events may overlap

\- Model focuses on one change point at a time

\- Other factors (GDP, exchange rates) not included



\## 8. Timeline

\- Task 1: Foundation (Completed ✓)

\- Task 2: Modeling (In Progress)

\- Task 3: Dashboard (Next)

