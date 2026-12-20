---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 5
---

[Download CV (PDF)]({{ '/assets/orbit/CV.pdf' | relative_url }})

## Education

{% for item in site.data.cv.cv.sections.Education %}
**{{ item.degree }} in {{ item.area }}**  
{{ item.institution }}, {{ item.location }} · {{ item.start_date | append: '-01' | date: '%b %Y' }} – {{ item.end_date | append: '-01' | date: '%b %Y' }}
{% if forloop.first %}  
Supervised at CVC by [Javier Vazquez-Corral](https://scholar.google.com/citations?user=gjnuPMoAAAAJ&hl=zh-CN) and [Lei Kang](https://scholar.google.com/citations?user=qDw6-z8AAAAJ&hl=zh-CN).

Joan Oró (FI) Predoctoral Fellowship · Government of Catalonia, 2024
{% endif %}

{% endfor %}

## Teaching

Teaching Assistant · Sep 2020 – Jan 2022
