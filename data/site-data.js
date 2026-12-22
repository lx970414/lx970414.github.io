/**
 * Personal Academic Homepage Data — Xiang Li (李享)
 *
 * Edit this file to update your profile, news, publications, education,
 * honors, academic service, or visitor settings. No HTML edits needed.
 */
window.SITE_DATA = {
  profile: {
    nameEn: "Xiang Li",
    nameZh: "李享",
    affiliation: "Ocean University of China",
    location: "Qingdao, China",
    locationUrl: "https://www.google.com/maps/search/?api=1&query=Qingdao,+China",
    avatar: "images/Li_Xiang.png",
    email: "lixiang1202@stu.ouc.edu.cn",
    googleScholar: "https://scholar.google.com/citations?user=4tUWtNAAAAAJ",
    github: "https://github.com/lx970414",
    scholarStats: {
      fallbackCitations: 149,
      urls: [
        "https://cdn.jsdelivr.net/gh/lx970414/lx970414.github.io@google-scholar-stats/gs_data.json",
        "https://raw.githubusercontent.com/lx970414/lx970414.github.io/google-scholar-stats/gs_data.json"
      ]
    }
  },

  about: {
    paragraphs: [
      'I am a Ph.D. student in <a href="https://sigma-ouc.github.io/en/" target="_blank" rel="noopener">SIGMA Lab</a>, Faculty of Information Science and Engineering, Ocean University of China, supervised by Prof. <a href="https://yuyanwei.github.io/" target="_blank" rel="noopener">Yanwei Yu (于彦伟)</a>.',
      'My research focuses on <strong>Data Mining</strong>, <strong>Graph Neural Networks</strong>, and <strong>Recommender Systems</strong>, spanning scalable graph learning, multiplex and heterogeneous graph modeling, hypergraph contrastive learning, and graph anomaly detection. I have published over 10 papers in premier international conferences and journals, including <strong>WWW</strong>, <strong>AAAI</strong>, <strong>ICDE</strong>, <strong>IJCAI</strong>, <strong>IEEE TKDE</strong>, and <strong>ACM TOIS</strong>.',
      'I warmly welcome academic exchanges and research collaborations. Feel free to reach out via email.'
    ],
    researchThemes: [
      "Data Mining",
      "Graph Neural Networks",
      "Recommender Systems"
    ]
  },

  news: [
    {
      date: "2026.01",
      html: 'One paper (<strong>ScaleGNN</strong>) was accepted by <strong>WWW 2026</strong>.'
    },
    {
      date: "2025.11",
      html: 'One paper (<strong>MRiemGNN</strong>) was accepted by <strong>AAAI 2026</strong>.'
    },
    {
      date: "2025.09",
      html: 'One paper on hypergraph contrastive learning for matrix completion was accepted by <strong>ACM TOIS</strong>.'
    },
    {
      date: "2025.03",
      html: 'One paper (<strong>UMGAD</strong>) was accepted by <strong>ICDE 2025</strong> (Second Round).'
    },
    {
      date: "2025.02",
      html: 'One paper on multiplex GNNs for recommendation was accepted by <strong>IEEE TKDE</strong>.'
    }
  ],

  /**
   * role:
   *   "first"    -> Blue bold author highlight (First-author pill)
   *   "cofirst"  -> Purple bold author highlight (Co-first-author pill)
   *   "coauthor" -> Dark charcoal bold author highlight
   *
   * distinction (optional):
   *   { label: "Oral", type: "oral" } or { label: "Spotlight", type: "spotlight" }
   */
  publications: [
    {
      id: "li2026scalegnn",
      year: 2026,
      venue: "WWW 2026",
      venueLogo: "images/venues/www2026.jpg",
      venueStyle: "logo",
      category: "conference",
      role: "first",
      title: "ScaleGNN: Towards Scalable Graph Neural Networks via Adaptive High-order Neighboring Feature Fusion",
      url: "https://arxiv.org/pdf/2504.15920",
      authors: [
        "Xiang Li",
        "Jianpeng Qi",
        "Haobing Liu",
        "Yuan Cao",
        "Guoqing Chao",
        "Zhongying Zhao",
        "Junyu Dong",
        "Xinwang Liu",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{li2026scalegnn,
  title     = {ScaleGNN: Towards Scalable Graph Neural Networks via Adaptive High-order Neighboring Feature Fusion},
  author    = {Li, Xiang and Qi, Jianpeng and Liu, Haobing and Cao, Yuan and Chao, Guoqing and Zhao, Zhongying and Dong, Junyu and Liu, Xinwang and Yu, Yanwei},
  booktitle = {Proceedings of the ACM Web Conference (WWW)},
  year      = {2026}
}`
    },
    {
      id: "li2026mriemgnn",
      year: 2026,
      venue: "AAAI 2026",
      venueLogo: "images/venues/aaai2026.png",
      venueStyle: "logo",
      category: "conference",
      role: "first",
      title: "Multiplex Heterogeneous Graph Neural Networks with Euclidean-Riemannian Mutual Space Synergy",
      url: "https://doi.org/10.1609/aaai.v40i18.38536",
      authors: [
        "Xiang Li",
        "Yuan Cao",
        "Zhongying Zhao",
        "Guoqing Chao",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{li2026mriemgnn,
  title     = {Multiplex Heterogeneous Graph Neural Networks with Euclidean-Riemannian Mutual Space Synergy},
  author    = {Li, Xiang and Cao, Yuan and Zhao, Zhongying and Chao, Guoqing and Yu, Yanwei},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2026},
  doi       = {10.1609/aaai.v40i18.38536}
}`
    },
    {
      id: "chen2026dualhybrid",
      year: 2026,
      venue: "IJCAI 2026",
      venueLogo: "images/venues/ijcai2026.png",
      venueStyle: "logo",
      category: "conference",
      role: "coauthor",
      title: "Dual-Channel Hybrid Graph Neural Network for Mobility Social Relationship Inference",
      url: "https://sigma-ouc.github.io/en/papers/",
      authors: [
        "Liangkun Chen",
        "Xiang Li",
        "Guiyuan Jiang",
        "Zhongying Zhao",
        "Junyu Dong",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{chen2026dualhybrid,
  title     = {Dual-Channel Hybrid Graph Neural Network for Mobility Social Relationship Inference},
  author    = {Chen, Liangkun and Li, Xiang and Jiang, Guiyuan and Zhao, Zhongying and Dong, Junyu and Yu, Yanwei},
  booktitle = {Proceedings of the International Joint Conference on Artificial Intelligence (IJCAI)},
  year      = {2026}
}`
    },
    {
      id: "zhu2026disentangled",
      year: 2026,
      venue: "IJCAI 2026",
      venueLogo: "images/venues/ijcai2026.png",
      venueStyle: "logo",
      category: "conference",
      role: "coauthor",
      title: "Disentangled Hypergraph Network with Implicit Structure Learning for Mobility Social Relationship Inference",
      url: "https://sigma-ouc.github.io/en/papers/",
      authors: [
        "Jingjing Zhu",
        "Xiang Li",
        "Dongliang Chen",
        "Haobing Liu",
        "Yuan Cao",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{zhu2026disentangled,
  title     = {Disentangled Hypergraph Network with Implicit Structure Learning for Mobility Social Relationship Inference},
  author    = {Zhu, Jingjing and Li, Xiang and Chen, Dongliang and Liu, Haobing and Cao, Yuan and Yu, Yanwei},
  booktitle = {Proceedings of the International Joint Conference on Artificial Intelligence (IJCAI)},
  year      = {2026}
}`
    },
    {
      id: "chen2026sentiment",
      year: 2026,
      venue: "IJCAI 2026",
      venueLogo: "images/venues/ijcai2026.png",
      venueStyle: "logo",
      category: "conference",
      role: "coauthor",
      title: "Sentiment-aware Rating-based Recommendation via Semantic-enhanced Item Alignment",
      url: "https://sigma-ouc.github.io/en/papers/",
      authors: [
        "Yingjie Chen",
        "Xiang Li",
        "Dongliang Chen",
        "Guoqing Chao",
        "Zhongying Zhao",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{chen2026sentiment,
  title     = {Sentiment-aware Rating-based Recommendation via Semantic-enhanced Item Alignment},
  author    = {Chen, Yingjie and Li, Xiang and Chen, Dongliang and Chao, Guoqing and Zhao, Zhongying and Yu, Yanwei},
  booktitle = {Proceedings of the International Joint Conference on Artificial Intelligence (IJCAI)},
  year      = {2026}
}`
    },
    {
      id: "yu2026jos",
      year: 2026,
      venue: "软件学报 2026",
      venueLogo: "images/venues/jos2026.jpg",
      venueStyle: "cover",
      category: "journal",
      role: "coauthor",
      title: "面向节点分类的多层异质图神经网络",
      url: "https://link.cnki.net/doi/10.13328/j.cnki.jos.007440",
      authors: [
        "于朋健",
        "李享",
        "齐建鹏",
        "于彦伟*",
        "董军宇"
      ],
      bibtex: `@article{yu2026mhgnn,
  title   = {面向节点分类的多层异质图神经网络},
  author  = {于朋健 and 李享 and 齐建鹏 and 于彦伟 and 董军宇},
  journal = {软件学报},
  volume  = {37},
  number  = {2},
  pages   = {716--731},
  year    = {2026},
  doi     = {10.13328/j.cnki.jos.007440}
}`
    },
    {
      id: "li2025tois",
      year: 2025,
      venue: "ACM TOIS",
      venueLogo: "images/venues/acm-tois.svg",
      venueStyle: "emblem",
      category: "journal",
      role: "first",
      title: "Multi-Channel Hypergraph Contrastive Learning for Matrix Completion",
      url: "https://dl.acm.org/doi/full/10.1145/3768319",
      authors: [
        "Xiang Li",
        "Changsheng Shui",
        "Zhongying Zhao",
        "Junyu Dong",
        "Yanwei Yu*"
      ],
      bibtex: `@article{li2025mhcl,
  title   = {Multi-Channel Hypergraph Contrastive Learning for Matrix Completion},
  author  = {Li, Xiang and Shui, Changsheng and Zhao, Zhongying and Dong, Junyu and Yu, Yanwei},
  journal = {ACM Transactions on Information Systems (TOIS)},
  volume  = {44},
  number  = {1},
  pages   = {16:1--16:27},
  year    = {2025},
  doi     = {10.1145/3768319}
}`
    },
    {
      id: "li2025umgad",
      year: 2025,
      venue: "ICDE 2025",
      venueLogo: "images/venues/icde2025.png",
      venueStyle: "emblem",
      category: "conference",
      role: "first",
      title: "UMGAD: Unsupervised Multiplex Graph Anomaly Detection",
      url: "https://ieeexplore.ieee.org/abstract/document/11113091",
      authors: [
        "Xiang Li",
        "Jianpeng Qi",
        "Zhongying Zhao",
        "Guanjie Zheng",
        "Lei Cao",
        "Junyu Dong",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{li2025umgad,
  title     = {UMGAD: Unsupervised Multiplex Graph Anomaly Detection},
  author    = {Li, Xiang and Qi, Jianpeng and Zhao, Zhongying and Zheng, Guanjie and Cao, Lei and Dong, Junyu and Yu, Yanwei},
  booktitle = {IEEE International Conference on Data Engineering (ICDE)},
  year      = {2025}
}`
    },
    {
      id: "li2025tkde",
      year: 2025,
      venue: "IEEE TKDE",
      venueLogo: "images/venues/tkde.jpg",
      venueStyle: "framed",
      category: "journal",
      role: "first",
      title: "Dual-Channel Multiplex Graph Neural Networks for Recommendation",
      url: "https://ieeexplore.ieee.org/abstract/document/10909460",
      authors: [
        "Xiang Li",
        "Chaofan Fu",
        "Zhongying Zhao",
        "Guanjie Zheng",
        "Chao Huang",
        "Yanwei Yu*",
        "Junyu Dong"
      ],
      bibtex: `@article{li2025dualchannel,
  title   = {Dual-Channel Multiplex Graph Neural Networks for Recommendation},
  author  = {Li, Xiang and Fu, Chaofan and Zhao, Zhongying and Zheng, Guanjie and Huang, Chao and Yu, Yanwei and Dong, Junyu},
  journal = {IEEE Transactions on Knowledge and Data Engineering (TKDE)},
  year    = {2025}
}`
    },
    {
      id: "he2025maskdgnn",
      year: 2025,
      venue: "IJCAI 2025",
      venueLogo: "images/venues/ijcai2025.png",
      venueStyle: "logo",
      category: "conference",
      role: "coauthor",
      title: "MaskDGNN: Self-Supervised Dynamic Graph Neural Networks with Activeness-aware Temporal Masking",
      url: "https://www.ijcai.org/proceedings/2025/0322.pdf",
      authors: [
        "Yiming He",
        "Xiang Li",
        "Zhongying Zhao",
        "Haobing Liu",
        "Peilan He",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{he2025maskdgnn,
  title     = {MaskDGNN: Self-Supervised Dynamic Graph Neural Networks with Activeness-aware Temporal Masking},
  author    = {He, Yiming and Li, Xiang and Zhao, Zhongying and Liu, Haobing and He, Peilan and Yu, Yanwei},
  booktitle = {Proceedings of the International Joint Conference on Artificial Intelligence (IJCAI)},
  year      = {2025}
}`
    },
    {
      id: "yang2025kbs",
      year: 2025,
      venue: "KBS 2025",
      venueLogo: "images/venues/kbs.jpg",
      venueStyle: "cover",
      category: "journal",
      role: "coauthor",
      title: "Local High-order Structure-aware Graph Neural Network for Motif Prediction",
      url: "https://www.sciencedirect.com/science/article/pii/S0950705125006641",
      authors: [
        "Wen Yang",
        "Xiang Li",
        "Bin Wang",
        "Jianpeng Qi",
        "Zhongying Zhao",
        "Peilan He",
        "Yanwei Yu*"
      ],
      bibtex: `@article{yang2025motif,
  title   = {Local High-order Structure-aware Graph Neural Network for Motif Prediction},
  author  = {Yang, Wen and Li, Xiang and Wang, Bin and Qi, Jianpeng and Zhao, Zhongying and He, Peilan and Yu, Yanwei},
  journal = {Knowledge-Based Systems},
  year    = {2025}
}`
    },
    {
      id: "shui2024ecml",
      year: 2024,
      venue: "ECML-PKDD 2024",
      venueLogo: "images/venues/ecml-pkdd2024.png",
      venueStyle: "emblem",
      category: "conference",
      role: "coauthor",
      title: "Hierarchical Graph Contrastive Learning for Review-Enhanced Recommendation",
      url: "https://drive.google.com/file/d/1iZ4VMs4IetM6CIfhigbode0Fl77oPJlJ/view?pli=1",
      authors: [
        "Changsheng Shui",
        "Xiang Li",
        "Jianpeng Qi",
        "Guiyuan Jiang",
        "Yanwei Yu*"
      ],
      bibtex: `@inproceedings{shui2024hgcl,
  title     = {Hierarchical Graph Contrastive Learning for Review-Enhanced Recommendation},
  author    = {Shui, Changsheng and Li, Xiang and Qi, Jianpeng and Jiang, Guiyuan and Yu, Yanwei},
  booktitle = {Joint European Conference on Machine Learning and Knowledge Discovery in Databases (ECML-PKDD)},
  year      = {2024}
}`
    }
  ],

  education: [
    {
      period: "2023.08 – Present",
      institution: "Ocean University of China",
      detail: "Ph.D. Student, Faculty of Information Science and Engineering (SIGMA Lab)"
    },
    {
      period: "2020.09 – 2023.06",
      institution: "Huazhong Agricultural University",
      detail: ""
    },
    {
      period: "2015.09 – 2019.06",
      institution: "Wuhan University of Technology",
      detail: ""
    }
  ],

  honors: {
    subheading: "Selected Honors",
    items: [
      "CAST Young Sci-Tech Talent Cultivation Program for Ph.D. Students, 2026.",
      "Outstanding Graduate of Ocean University of China, 2026.",
      "National Scholarship for Doctoral Students, 2025.",
      "Outstanding Graduate Student, Ocean University of China, 2025."
    ]
  },

  service: {
    groups: [
      {
        title: "Conference Reviewing & Program Committees",
        entries: [
          { venue: "WWW", detail: "2027" },
          { venue: "WSDM", detail: "2027 (PC)" }
        ]
      },
      {
        title: "Journal Reviewing",
        entries: [
          { venue: "IEEE TKDE", detail: "" },
          { venue: "IEEE TNNLS", detail: "" },
          { venue: "Neurocomputing", detail: "" }
        ]
      }
    ]
  },

  visitors: {
    /**
     * Optional: If you register a free MapMyVisitors globe widget at https://mapmyvisitors.com/,
     * paste its script src URL below (e.g. "//mapmyvisitors.com/globe.js?d=YOUR_ID") to replace
     * the built-in interactive 3D globe automatically.
     */
    mapMyVisitorsScript: "",
    locations: [
      { name: "Singapore", lat: 1.3521, lon: 103.8198 },
      { name: "Hong Kong", lat: 22.3193, lon: 114.1694 }
    ]
  }
};
