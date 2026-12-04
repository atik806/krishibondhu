# Planned architecture

Built during the official build phase (Dec 11, 12:00 PM – Dec 20, 2026). Nothing below exists
in code before then.

```mermaid
flowchart LR
  subgraph Phone["Farmer PWA (Next.js, offline)"]
    CAM[Camera] --> MODEL["On-device CNN<br/>TF.js / ONNX Web"]
    MODEL --> GUARD{"Confidence ≥ 60%<br/>and is a leaf?"}
    GUARD -- yes --> ADVICE["Bangla IPM advice<br/>+ voice"]
    GUARD -- no --> QUEUE[Send to expert]
    CACHE[(Offline cache)]
  end

  Phone -- sync when online --> API[FastAPI]
  API --> DB[("PostgreSQL + PostGIS")]
  WX[Open-Meteo] --> RULES["Spray & disease-risk rules"]
  RULES --> API
  DB --> OUT["Outbreak engine<br/>DBSCAN / grid + threshold"]
  OUT --> ALERTS[Village alerts]
  ALERTS --> Phone
  API --> DASH["Dealer & Officer dashboards<br/>map · expert queue · SDG panel"]
```

## Tables (planned)

users, farmers, dealers, farms, diagnoses, crops, diseases, treatments, weather_cache,
outbreak_clusters, alerts, expert_cases, kpi_events

## Why it isn't a wrapper

1. Own image model with an unknown class, confidence scoring and Grad-CAM
2. Own Bangla treatment knowledge base (IPM first, curated from BRRI / BARI / DAE)
3. Own weather spray-timing and disease-risk rules
4. Own outbreak clustering engine

Any LLM would only be a small, retrieval-grounded add-on.
