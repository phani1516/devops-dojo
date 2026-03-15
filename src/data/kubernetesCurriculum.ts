import { ModuleData } from './linuxCurriculum';

export const kubernetesCurriculum: ModuleData[] = [
  {
    id: 1,
    title: 'What Kubernetes Is',
    description: 'Understand the difference between Docker packaging and Kubernetes orchestration.',
    category: 'Foundations',
    icon: 'Network',
    slides: [
      {
        id: 101,
        type: 'intro',
        title: 'Why Docker alone is not enough',
        learningObjective: 'Understand the limits of single containers and the need for orchestration.',
        conceptExplanation: 'Docker helps you package an app. Kubernetes helps you run that app reliably when real-world systems get larger, busier, and less predictable.',
      },
      {
        id: 102,
        type: 'learn',
        title: 'The cluster idea',
        learningObjective: 'Think in desired outcomes across many machines.',
        conceptExplanation: 'Kubernetes manages workloads across a cluster rather than treating each machine as a separate manual task.',
        commonMistakes: [
          'Thinking Kubernetes is just a way to run `docker run` on multiple laptops.',
          'Trying to manually place containers onto specific physical servers.'
        ],
        expectedCommand: 'kubectl get all',
        successOutput: 'NAME                 TYPE        CLUSTER-IP   EXTERNAL-IP   PORT(S)   AGE\\nservice/kubernetes   ClusterIP   10.0.0.1     <none>        443/TCP   10d',
      },
      {
        id: 103,
        type: 'reward',
        title: 'Cluster Intuition Unlocked',
        conceptExplanation: 'You now understand that Kubernetes is an orchestrator, not just a container runtime.',
      }
    ]
  },
  {
    id: 2,
    title: 'Cluster, Control Plane, and Nodes',
    description: 'Learn how a cluster is structured and who makes the decisions.',
    category: 'Architecture',
    icon: 'Server',
    slides: [
      {
        id: 201,
        type: 'intro',
        title: 'The cluster has layers',
        learningObjective: 'Differentiate between the control plane and worker nodes.',
        conceptExplanation: 'Think of the cluster as a managed city: planners make decisions (Control Plane), and buildings host the activity (Nodes).',
      },
      {
        id: 202,
        type: 'challenge',
        title: 'Inspect the Nodes',
        learningObjective: 'View the machines that run your workloads.',
        conceptExplanation: 'Nodes run components such as kubelet and the container runtime. Let us view the nodes in our cluster.',
        expectedCommand: 'kubectl get nodes',
        successOutput: 'NAME               STATUS   ROLES   AGE   VERSION\\naks-agentpool-1    Ready    <none>  10d   v1.28.3\\naks-agentpool-2    Ready    <none>  10d   v1.28.3',
      },
      {
        id: 203,
        type: 'reward',
        title: 'Architecture Verified',
        conceptExplanation: 'You have successfully queried the cluster infrastructure level.',
      }
    ]
  },
  {
    id: 3,
    title: 'Pods and Desired State',
    description: 'Understand the basic workload unit and how Kubernetes reconciles state.',
    category: 'Workloads',
    icon: 'Box',
    slides: [
      {
        id: 301,
        type: 'intro',
        title: 'The pod is the workload unit',
        learningObjective: 'Define what a pod is.',
        conceptExplanation: 'Pods run one or more containers and share network and storage context.',
      },
      {
        id: 302,
        type: 'learn',
        title: 'Kubernetes thinks in goals',
        learningObjective: 'Understand desired state reconciliation.',
        conceptExplanation: 'You declare the desired state, such as how many replicas should exist, and Kubernetes works to make reality match that declaration. A pod is not a pet.',
        commonMistakes: [
          'Naming pods specifically and panicking when the name changes.',
          'Assuming a replaced pod means a system failure instead of a successful self-heal.'
        ],
        expectedCommand: 'kubectl get pods',
        successOutput: 'NAME                           READY   STATUS    RESTARTS   AGE\\npython-app-7d6f5c8-v9q1x       1/1     Running   0          2m',
      },
      {
        id: 303,
        type: 'reward',
        title: 'Pod Model Mastered',
        conceptExplanation: 'You understand that Kubernetes manages disposable pods to achieve your desired state.',
      }
    ]
  },
  {
    id: 4,
    title: 'Self-Healing',
    description: 'See what happens when a pod breaks.',
    category: 'Operations',
    icon: 'Activity',
    slides: [
      {
        id: 401,
        type: 'intro',
        title: 'One pod fails. Then what?',
        learningObjective: 'Understand how Kubernetes reacts to failure.',
        conceptExplanation: 'When a pod managed by a controller fails, Kubernetes replaces it to maintain the declared replica count. Recovery is part of the design.',
      },
      {
        id: 402,
        type: 'challenge',
        title: 'Check service stability',
        learningObjective: 'Understand why users should not chase volatile pods.',
        conceptExplanation: 'Services provide stable access and stop routing traffic to unhealthy pods...',
        expectedCommand: 'kubectl get svc',
        successOutput: 'NAME         TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE\\npython-app   ClusterIP   10.0.124.9   <none>        80/TCP    2m',
      },
      {
        id: 403,
        type: 'reward',
        title: 'Self-Healing Validated',
        conceptExplanation: 'You understand how services abstract away pod volatility.',
      }
    ]
  },
  {
    id: 5,
    title: 'AKS Node Pools and Namespaces',
    description: 'Learn AKS operating context and cluster organization.',
    category: 'Azure',
    icon: 'Layers',
    slides: [
      {
        id: 501,
        type: 'intro',
        title: 'Logical rooms inside the cluster',
        learningObjective: 'Understand why we organize resources into namespaces.',
        conceptExplanation: 'A namespace is like a labeled room in the same building, not a separate cluster.',
      },
      {
        id: 502,
        type: 'learn',
        title: 'System vs app concerns',
        learningObjective: 'Separate control infrastructure from user workloads.',
        conceptExplanation: 'AKS uses node pools to group nodes. Do not deploy normal app workloads into `kube-system`.',
        commonMistakes: [
          'Deploying your REST API into the kube-system namespace.',
        ],
        expectedCommand: 'kubectl get namespaces',
        successOutput: 'NAME                 STATUS   AGE\\ndefault              Active   10d\\nkube-system          Active   10d\\napp-routing-system   Active   10d',
      },
      {
        id: 503,
        type: 'reward',
        title: 'Cluster Explorer',
        conceptExplanation: 'You understand how to partition cluster resources logically.',
      }
    ]
  },
  {
    id: 6,
    title: 'Reading Kubernetes YAML',
    description: 'Transition from visual understanding into manifest fluency.',
    category: 'Manifests',
    icon: 'FileCode',
    slides: [
      {
        id: 601,
        type: 'intro',
        title: 'Kubernetes reads declarations',
        learningObjective: 'Understand YAML structure and intent.',
        conceptExplanation: 'Read a manifest to understand its block purpose: identity, replicas, selector, pod template, image, and ports.',
      },
      {
        id: 602,
        type: 'challenge',
        title: 'Apply the deployment',
        learningObjective: 'Submit desired state to the cluster.',
        conceptExplanation: '`kubectl apply` creates or updates resources based on your manifest file.',
        expectedCommand: 'kubectl apply -f deployment.yaml',
        successOutput: 'deployment.apps/python-app configured',
      },
      {
        id: 603,
        type: 'reward',
        title: 'Manifest Master',
        conceptExplanation: 'You correctly submitted a YAML intent to the control plane.',
      }
    ]
  },
  {
    id: 7,
    title: 'First Apply Workflow',
    description: 'Learn the core apply-and-inspect loop.',
    category: 'Operations',
    icon: 'CheckCircle2',
    slides: [
      {
        id: 701,
        type: 'intro',
        title: 'The cluster responds over time',
        learningObjective: 'Understand that apply does not mean instant readiness.',
        conceptExplanation: 'After apply, inspection matters. Kubernetes reconciles gradually.',
      },
      {
        id: 702,
        type: 'learn',
        title: 'Apply the Service',
        learningObjective: 'Create stable connectivity.',
        conceptExplanation: 'Now apply the service manifest so the pods can be reached.',
        commonMistakes: [
          'Applying a Service and assuming the app works when the label selectors do not match the pods.'
        ],
        expectedCommand: 'kubectl apply -f service.yaml',
        successOutput: 'service/python-app created',
      },
      {
        id: 703,
        type: 'reward',
        title: 'Workflow Understood',
        conceptExplanation: 'You now know to look for gradual readiness after declaring state.',
      }
    ]
  },
  {
    id: 8,
    title: 'Inspecting with Get and Describe',
    description: 'Navigate summary vs deep inspection.',
    category: 'Debugging',
    icon: 'Terminal',
    slides: [
      {
        id: 801,
        type: 'intro',
        title: 'Start with get, move to describe',
        learningObjective: 'Read concise state, then investigate events.',
        conceptExplanation: 'Good operators inspect first. `describe` gives detailed information and event history.',
      },
      {
        id: 802,
        type: 'challenge',
        title: 'Investigate a Pod',
        learningObjective: 'Dig deeper into a resource.',
        conceptExplanation: 'Use describe on a pod to see its lifecycle events and potential pull errors.',
        expectedCommand: 'kubectl describe pod python-app-7d6f5c8',
        successOutput: 'Name: python-app-7d6f5c8...\\nEvents:\\n  Type    Reason     Age   From               Message\\n  Normal  Scheduled  1m    default-scheduler  Successfully assigned default/python-app to node',
      },
      {
        id: 803,
        type: 'reward',
        title: 'Inspector Badge',
        conceptExplanation: 'You know exactly how to gather resource clues.',
      }
    ]
  },
  {
    id: 9,
    title: 'Logs, Exec, and Port-Forward',
    description: 'Learn first-line debugging skills.',
    category: 'Debugging',
    icon: 'Terminal',
    slides: [
      {
        id: 901,
        type: 'intro',
        title: 'Read what the app is saying',
        learningObjective: 'Extract logs from a running container.',
        conceptExplanation: 'Logs are often the fastest look into app failure. Exec allows interactive inspection.',
      },
      {
        id: 902,
        type: 'learn',
        title: 'Check application logs',
        learningObjective: 'Retrieve standard output from a pod.',
        conceptExplanation: 'Before restarting things blindly, check the logs to see what the Python runtime is printing.',
        commonMistakes: [
          'Using exec to run tail inside the container instead of just using kubectl logs.'
        ],
        expectedCommand: 'kubectl logs deploy/python-app',
        successOutput: '* Running on http://0.0.0.0:5000/ (Press CTRL+C to quit)',
      },
      {
        id: 903,
        type: 'reward',
        title: 'Troubleshooter',
        conceptExplanation: 'You can extract runtime application errors securely.',
      }
    ]
  },
  {
    id: 10,
    title: 'Scaling and Rollouts',
    description: 'Change desired replica counts and watch the rollout.',
    category: 'Operations',
    icon: 'Layers',
    slides: [
      {
        id: 1001,
        type: 'intro',
        title: 'More replicas, same app',
        learningObjective: 'Understand scaling as desired state manipulation.',
        conceptExplanation: 'Scaling is one of the clearest examples of desired state in action.',
      },
      {
        id: 1002,
        type: 'challenge',
        title: 'Scale the deployment',
        learningObjective: 'Increase the running replicas.',
        conceptExplanation: 'Scale the python app deployment to 3 replicas using imperative command syntax.',
        expectedCommand: 'kubectl scale --replicas=3 deployment/python-app',
        successOutput: 'deployment.apps/python-app scaled',
      },
      {
        id: 1003,
        type: 'reward',
        title: 'Autoscaler',
        conceptExplanation: 'You successfully multiplied your workload capacity.',
      }
    ]
  },
  {
    id: 16,
    title: 'Capstone: Python App on AKS',
    description: 'Bring together intuition, YAML, kubectl, and failure handling.',
    category: 'Capstone',
    icon: 'Flag',
    slides: [
      {
        id: 1601,
        type: 'intro',
        title: 'Deploy the Python app to AKS',
        learningObjective: 'Apply a full application and prove it works.',
        conceptExplanation: 'Your job is to deploy the Python app into an AKS environment, understand where the cluster places it, and investigate its behavior.',
      },
      {
        id: 1602,
        type: 'challenge',
        title: 'Apply and Inspect',
        learningObjective: 'Verify deployment health.',
        conceptExplanation: 'Apply the latest edits to the yaml in your editor, then verify the pods are running.',
        expectedCommand: 'kubectl get pods',
        successOutput: 'NAME                           READY   STATUS    RESTARTS   AGE\\npython-app-7d6f5c8-v9q1x       1/1     Running   0          2m\\npython-app-7d6f5c8-k3m2a       1/1     Running   0          2m',
      },
      {
        id: 1603,
        type: 'reward',
        title: 'Kubernetes Operator',
        conceptExplanation: 'You have earned the Kubernetes Operator badge and completed the container orchestration learning path.',
      }
    ]
  }
];
