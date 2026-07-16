# brent-oil-change-point-analysis

Change point analysis of Brent oil prices with Bayesian methods



\# Brent Oil Price Change Point Analysis



!\[Unit Tests](https://github.com/YOUR\_USERNAME/brent-oil-change-point-analysis/actions/workflows/unittests.yml/badge.svg)



\## Overview

Bayesian change point detection on Brent oil prices (1987-2022) to identify structural breaks associated with major geopolitical and economic events.



\## Project Structure
├── .github/workflows/ # CI/CD workflows

├── data/

│ ├── BrentOilPrices.csv # Oil price data

│ └── events.csv # Event dataset

├── notebooks/

│ ├── 01\_exploratory\_analysis.ipynb

│ └── 02\_bayesian\_change\_point.ipynb

├── src/ # Source code

├── tests/ # Unit tests

├── requirements.txt # Dependencies

└── README.md



\## Setup

```bash

\# Create virtual environment

python -m venv venv

source venv/bin/activate  # On Windows: venv\\Scripts\\activate



\# Install dependencies

pip install -r requirements.txt



\# Run tests

pytest tests/

## Dashboard

![Dashboard Full View](screenshots/dashboard_full.png)

### Features
- Interactive price chart with event highlighting
- Date range filtering
- Event impact analysis
- Key metrics display

![Event Highlight](screenshots/event_highlight.png)
![Event Impact](screenshots/event_impact.png)

\---



