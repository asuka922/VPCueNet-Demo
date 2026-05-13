window.DEMO_DATA = {
  paperTitle: "VPCueNet Demo",
  sample: {
    id: "generated-table-demo",
    title: "VPCueNet Experiments",
    description: "...",
    references: {
      mixture: {
        label: "Mixture",
        path: "./generated_table_demo/mixture.wav",
        available: true,
      },
    },
    speakers: [
      {
        id: "spk1",
        label: "spk1",
        title: "Female Target",
        shortLabel: "Female",
        videoPath: "./generated_table_demo/female.mp4",
        cleanPath: "./generated_table_demo/spk1_clean.wav",
        prePath: "./generated_table_demo/female_pre.wav",
      },
      {
        id: "spk2",
        label: "spk2",
        title: "Male Target",
        shortLabel: "Male",
        videoPath: "./generated_table_demo/male.mp4",
        cleanPath: "./generated_table_demo/spk2_clean.wav",
        prePath: "./generated_table_demo/male_pre.wav",
      },
    ],


    cleanCueGroup: {
      id: "clean-cue-grid",
      conditions: ["spk1 Result (Female)", "spk2 Result (Male)"],
      rows: [
        {
          label: "Clean Reference",
          outputs: [
            "./generated_table_demo/spk1_clean.wav",
            "./generated_table_demo/spk2_clean.wav"
          ]
        },
      {
          label: "SepFormer (No-Cue)",
          outputs: [
            "./generated_table_demo/clean/sepformer/speaker1.wav",
            "./generated_table_demo/clean/sepformer/speaker2.wav"
          ]
        },
        {
          label: "AV-SepFormer (V-only)",
          outputs: [
            "./generated_table_demo/clean/av_sepformer/speaker1.wav",
            "./generated_table_demo/clean/av_sepformer/speaker2.wav"
          ]
        },
        {
          label: "Pre-SepFormer (Pre-only)",
          outputs: [
            "./generated_table_demo/clean/pre_sepformer/speaker1.wav",
            "./generated_table_demo/clean/pre_sepformer/speaker2.wav"
          ]
        },
        {
          label: "VP-SepFormer (Baseline)",
          outputs: [
            "./generated_table_demo/clean/vp_sepformer/speaker1.wav",
            "./generated_table_demo/clean/vp_sepformer/speaker2.wav"
          ]
        },
        {
          label: "VPCueNet (Ours)",
          outputs: [
            "./generated_table_demo/clean/vpcuenet/speaker1.wav",
            "./generated_table_demo/clean/vpcuenet/speaker2.wav"
          ]
        }
      ]
    },

    stressGroups: [
      // 1. 视觉：嘴部遮挡 (Mouth Occlusion) - 对应论文 0, 0.2, 0.4, 0.6, 0.8
      {
        id: "stress-mouth-grid",
        title: "Visual Stress · Mouth Occlusion",
        conditions: ["0%", "20%", "40%", "60%", "80%"],
        sampleRow: {
          label: "Stressed Video",
          type: "video",
          items: [
            { path: "./generated_table_demo/female.mp4", label: "0%" },
            { path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.2/segment_0069.mp4", label: "20%" },
            { path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.4/segment_0069.mp4", label: "40%" },
            { path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.6/segment_0069.mp4", label: "60%" },
            { path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.8/segment_0069.mp4", label: "80%" },
          ],
        },
        rows: [
          {
            label: "V-only (AV-SepFormer)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/v_only/0.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/v_only/20.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/v_only/40.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/v_only/60.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/v_only/80.wav",
            ],
          },
          {
            label: "VP-SepFormer (Baseline)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vp_sepformer/0.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vp_sepformer/20.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vp_sepformer/40.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vp_sepformer/60.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vp_sepformer/80.wav",
            ],
          },
          {
            label: "VPCueNet (Ours)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vpcuenet/0.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vpcuenet/20.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vpcuenet/40.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vpcuenet/60.wav",
              "./generated_table_demo/stress/stress_visual/mouth_occlusion/vpcuenet/80.wav",
            ],
          },
        ],
      },

      // 2. 视觉：掉帧 (Frame Dropping) - 对应论文 0, 0.1, 0.2, 0.3, 0.4
      {
        id: "stress-frame-drop-grid",
        title: "Visual Stress · Frame Dropping",
        conditions: ["0%", "10%", "20%", "30%", "40%"],
        sampleRow: {
          label: "Stressed Video",
          type: "video",
          items: [
            { path: "./generated_table_demo/female.mp4", label: "0%" },
            { path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/10.mp4", label: "10%" },
            { path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/20.mp4", label: "20%" },
            { path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/30.mp4", label: "30%" },
            { path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/40.mp4", label: "40%" },
          ],
        },
        rows: [
          {
            label: "V-only (AV-SepFormer)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/frame_drop/v_only/0.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/v_only/10.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/v_only/20.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/v_only/30.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/v_only/40.wav",
            ],
          },
          {
            label: "VP-SepFormer (Baseline)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/frame_drop/vp_sepformer/0.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vp_sepformer/10.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vp_sepformer/20.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vp_sepformer/30.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vp_sepformer/40.wav",
            ],
          },
          {
            label: "VPCueNet (Ours)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/frame_drop/vpcuenet/0.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vpcuenet/10.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vpcuenet/20.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vpcuenet/30.wav",
              "./generated_table_demo/stress/stress_visual/frame_drop/vpcuenet/40.wav",
            ],
          },
        ],
      },

      // 3. 视觉：低分辨率 (Resolution Degradation) - 对应论文 1.0, 0.75, 0.5, 0.35, 0.25
      {
        id: "stress-resolution-grid",
        title: "Visual Stress · Resolution",
        conditions: ["1.0x", "0.75x", "0.5x", "0.35x", "0.25x"],
        sampleRow: {
          label: "Stressed Video",
          type: "video",
          items: [
            { path: "./generated_table_demo/female.mp4", label: "1.0x" },
            { path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.75.mp4", label: "0.75x" },
            { path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.5.mp4", label: "0.5x" },
            { path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.35.mp4", label: "0.35x" },
            { path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.25.mp4", label: "0.25x" },
          ],
        },
        rows: [
          {
            label: "V-only (AV-SepFormer)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/resolution/v_only/1.0.wav",
              "./generated_table_demo/stress/stress_visual/resolution/v_only/0.75.wav",
              "./generated_table_demo/stress/stress_visual/resolution/v_only/0.5.wav",
              "./generated_table_demo/stress/stress_visual/resolution/v_only/0.35.wav",
              "./generated_table_demo/stress/stress_visual/resolution/v_only/0.25.wav",
            ],
          },
          {
            label: "VP-SepFormer (Baseline)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/resolution/vp_sepformer/1.0.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vp_sepformer/0.75.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vp_sepformer/0.5.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vp_sepformer/0.35.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vp_sepformer/0.25.wav",
            ],
          },
          {
            label: "VPCueNet (Ours)",
            outputs: [
              "./generated_table_demo/stress/stress_visual/resolution/vpcuenet/1.0.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vpcuenet/0.75.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vpcuenet/0.5.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vpcuenet/0.35.wav",
              "./generated_table_demo/stress/stress_visual/resolution/vpcuenet/0.25.wav",
            ],
          },
        ],
      },

      // 4. 音频：短音频注册 (Short Duration) - 对应论文 Full, 2.0s, 1.5s, 1.0s, 0.5s
      {
        id: "stress-duration-grid",
        title: "Pre-enrollment Stress · Short Enrollment",
        conditions: ["Full", "2.0s", "1.5s", "1.0s", "0.5s"],
        prePromptLabel: "Stressed Pre",
        prePromptAudios: [
          "./generated_table_demo/stress/stress_pre/duration/pre_prompt/full.wav",
          "./generated_table_demo/stress/stress_pre/duration/pre_prompt/2.0s.wav",
          "./generated_table_demo/stress/stress_pre/duration/pre_prompt/1.5s.wav",
          "./generated_table_demo/stress/stress_pre/duration/pre_prompt/1.0s.wav",
          "./generated_table_demo/stress/stress_pre/duration/pre_prompt/0.5s.wav",
        ],
        rows: [
          {
            label: "Pre-only (Pre-SepFormer)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/duration/pre_only/full.wav",
              "./generated_table_demo/stress/stress_pre/duration/pre_only/2.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/pre_only/1.5s.wav",
              "./generated_table_demo/stress/stress_pre/duration/pre_only/1.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/pre_only/0.5s.wav",
            ],
          },
          {
            label: "VP-SepFormer (Baseline)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/duration/vp_sepformer/full.wav",
              "./generated_table_demo/stress/stress_pre/duration/vp_sepformer/2.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vp_sepformer/1.5s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vp_sepformer/1.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vp_sepformer/0.5s.wav",
            ],
          },
          {
            label: "VPCueNet (Ours)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/duration/vpcuenet/full.wav",
              "./generated_table_demo/stress/stress_pre/duration/vpcuenet/2.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vpcuenet/1.5s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vpcuenet/1.0s.wav",
              "./generated_table_demo/stress/stress_pre/duration/vpcuenet/0.5s.wav",
            ],
          },
        ],
      },

      // 5. 音频：加性噪声 (Additive Noise) - 对应论文 Clean, 20dB, 15dB, 10dB, 5dB
      {
        id: "stress-noise-grid",
        title: "Pre-enrollment Stress · Additive Noise",
        conditions: ["Clean", "20dB", "15dB", "10dB", "5dB"],
        prePromptLabel: "Stressed Pre",
        prePromptAudios: [
          "./generated_table_demo/stress/stress_pre/noise/pre_prompt/clean.wav",
          "./generated_table_demo/stress/stress_pre/noise/pre_prompt/20db.wav",
          "./generated_table_demo/stress/stress_pre/noise/pre_prompt/15db.wav",
          "./generated_table_demo/stress/stress_pre/noise/pre_prompt/10db.wav",
          "./generated_table_demo/stress/stress_pre/noise/pre_prompt/5db.wav",
        ],
        rows: [
          {
            label: "Pre-only (Pre-SepFormer)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/noise/pre_only/clean.wav",
              "./generated_table_demo/stress/stress_pre/noise/pre_only/20db.wav",
              "./generated_table_demo/stress/stress_pre/noise/pre_only/15db.wav",
              "./generated_table_demo/stress/stress_pre/noise/pre_only/10db.wav",
              "./generated_table_demo/stress/stress_pre/noise/pre_only/5db.wav",
            ],
          },
          {
            label: "VP-SepFormer (Baseline)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/noise/vp_sepformer/clean.wav",
              "./generated_table_demo/stress/stress_pre/noise/vp_sepformer/20db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vp_sepformer/15db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vp_sepformer/10db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vp_sepformer/5db.wav",
            ],
          },
          {
            label: "VPCueNet (Ours)",
            outputs: [
              "./generated_table_demo/stress/stress_pre/noise/vpcuenet/clean.wav",
              "./generated_table_demo/stress/stress_pre/noise/vpcuenet/20db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vpcuenet/15db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vpcuenet/10db.wav",
              "./generated_table_demo/stress/stress_pre/noise/vpcuenet/5db.wav",
            ],
          },
        ],
      },
    ],

    // ==========================================
    // 新增：Table III 专属 7x5 双弱边界矩阵数据
    // ==========================================
    dualWeakMatrix: {
      id: "stress-dual-weak-grid",
      basePath: "./generated_table_demo/stress/dual_weak", // 存放双弱结果的根目录

      cueFreePath: "./generated_table_demo/clean/sepformer/speaker1.wav",
      
      // 横轴：5 个 Pre-enrollment 条件 (Clean + L1/L4)
      preCols: [
        { id: "P_C", label: "Clean Pre<br/>(Full, Clean)", path: "./generated_table_demo/female_pre.wav" },
        { id: "P_D1", label: "Dur-L1<br/>(2.0s)", path: "./generated_table_demo/stress/stress_pre/duration/pre_prompt/2.0s.wav" },
        { id: "P_D4", label: "Dur-L4<br/>(0.5s)", path: "./generated_table_demo/stress/stress_pre/duration/pre_prompt/0.5s.wav" },
        { id: "P_N1", label: "Noise-L1<br/>(20dB)", path: "./generated_table_demo/stress/stress_pre/noise/pre_prompt/20db.wav" },
        { id: "P_N4", label: "Noise-L4<br/>(5dB)", path: "./generated_table_demo/stress/stress_pre/noise/pre_prompt/5db.wav" }
      ],

      // 纵轴：7 个 Visual 条件 (Clean + L1/L4)
      visRows: [
        { id: "V_C", label: "Clean Video<br/>(0% Degraded)", path: "./generated_table_demo/female.mp4" },
        { id: "V_O1", label: "Occ-L1<br/>(20% Occlusion)", path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.2/segment_0069.mp4" },
        { id: "V_O4", label: "Occ-L4<br/>(80% Occlusion)", path: "./generated_table_demo/stress/stress_visual/mouth_occlusion/input_videos/video_stress_face_0.8/segment_0069.mp4" },
        { id: "V_F1", label: "Drop-L1<br/>(10% Drop)", path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/10.mp4" },
        { id: "V_F4", label: "Drop-L4<br/>(40% Drop)", path: "./generated_table_demo/stress/stress_visual/frame_drop/input_videos/40.mp4" },
        { id: "V_R1", label: "Res-L1<br/>(0.75x Res)", path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.75.mp4" },
        { id: "V_R4", label: "Res-L4<br/>(0.25x Res)", path: "./generated_table_demo/stress/stress_visual/resolution/input_videos/0.25.mp4" }
      ]
    }
  },
};