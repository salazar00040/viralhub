var e=`---
titulo: How the YouTube Algorithm Works, According to YouTube
descricao: What YouTube's own engineers say about how the system picks videos for Home, suggested videos and search, and what creators can do with it.
data: 2026-12-10
leitura: 7
categoria: Algorithm
---
The YouTube algorithm isn't a single rule. It's a set of systems that tries to predict, for each person, which video they'll watch and be glad they watched. Clicks count, but what happens after the click counts more: how long the person stays, whether they like the video, how they answer YouTube's surveys, whether they tap "Not interested" and whether they come back to the platform in the following days. For creators, the practical takeaway is simple: your title and thumbnail need to promise something the video truly delivers, to a well-defined audience.

This article sums up a review of 48 papers published by YouTube and Google engineers between 2008 and 2026, plus the platform's official documentation. One caveat first: each paper describes one piece of the system at the time it came out. YouTube has never published the full recipe, and it changes all the time.

## Where the algorithm decides what shows up

The system picks videos in several places, each with its own logic.

- **Home:** the feed people see when they open the app. It's built just for them, based on what they've watched, what they've searched for and the channels they subscribe to.
- **Suggested videos ("Up next"):** the videos beside or below the one that's playing. Here, the current video carries a lot of weight, along with what other people watched after it.
- **Search:** the person types what they want. On its official How YouTube Works site, YouTube explains that search mainly considers relevance (how well the title, description and content match the query), engagement and quality.

Recommendations have been central for a long time. In 2010, in the first paper to describe the system, YouTube engineers (Davidson and colleagues) reported that about 60% of clicks on the home page already came from recommendations.

## How the system chooses: filter first, then rank

The most-cited paper on the subject, from 2016 (Covington, Adams and Sargin), explains that the choice happens in two stages. First, a few systems pull a few hundred candidates out of a huge catalog: videos similar to what the person has already watched, videos enjoyed by people with similar taste, and so on. Then a ranking model scores each candidate and builds the final list.

That design still holds. In 2025, YouTube engineers (He and colleagues) described a language model that already helps pick the next video, for both long videos and Shorts.

## What goes into each video's score

### Clicks alone aren't enough

In the 2016 paper, the engineers explain why the ranking doesn't sort videos by click-through rate (CTR): sorting by clicks favors misleading videos that people open and don't finish. So the main target became expected watch time.

In 2019, another paper (Zhao and colleagues, on the "Up next" list) showed that the ranking had started predicting several things at once: whether the person will click, how long they'll watch, whether they'll like the video and whether they'll dismiss it. The same paper describes a correction for the fact that the first video in the list gets more clicks just for being on top.

> The click opens the door. What the person does next decides whether the video keeps being shown.

### The four groups of signals

YouTube's official document "How YouTube recommends videos" sorts the signals into four groups:

- **Context:** location, language and time of day.
- **The person's activity:** subscriptions, search history and watch history.
- **Video performance:** whether people choose to watch it when it shows up (CTR and feedback), how long they watch (average view duration) and whether they enjoy it (likes, dislikes and in-app surveys).
- **Responsibility:** YouTube recommends less "borderline" content, which comes close to breaking the rules without quite breaking them.

A 2018 paper (Beutel and colleagues) shows that the device and the page the person came from also count.

### Satisfaction surveys

Questions like "Did you enjoy this video?", which YouTube shows after some videos, become training data. A 2020 paper (Christakopoulou and colleagues) explains that the model corrects for the fact that people who answer surveys are different from people who don't. That way it estimates satisfaction for every view, not just the ones that got an answer.

In 2021, Cristos Goodrow, YouTube's VP of Engineering, wrote on the [official blog](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/) that the goal is "valued" watch time: it isn't enough for someone to watch; they need to feel it was worth it.

### Negative signals

The "Not interested" and "Don't recommend channel" options, along with dislikes, also go into training. A 2023 paper (Wang and colleagues) describes how these signals make the system quickly stop showing similar things to that person. In other words, a misleading title can cost more than a lost click: it can push your channel away from that viewer.

### The long-term goal

Papers from 2019 (Chen and colleagues) and 2022 (Wang and colleagues) show that YouTube tries to improve the whole session and the person's return in the days that follow, not just the next click. Videos that leave people satisfied help with that goal, and those are the videos the system learns to show more.

## Do new videos and small channels stand a chance?

They do, and that's by design. Three points from the papers help anyone starting out:

- **A lane for new videos.** A 2023 paper (Wang and colleagues, "Fresh Content Needs More Attention") describes a system just for recent uploads. It shows the video to a few people and learns from their reactions almost in real time. Back in 2016, the model already took a video's age into account to make room for new content.
- **The system understands the content.** A 2024 paper (Singh and colleagues) shows that each video gets a code based on what it is. So a new or niche video benefits from what the system already knows about similar videos.
- **Showing new things is part of the plan.** A 2021 paper (Chen and colleagues) measured that introducing people to new interests improves their experience over the long run. That's why the system sets aside room for discovery.

## Shorts follow a different logic

In the Shorts feed there's no click: the video starts on its own. A 2023 paper (Liu and colleagues) shows that the signals there are different, such as swiping to the next video and how long the person stays on it. In 2026, another paper (Jiang and colleagues) explained that a model trained on long videos doesn't work well on Shorts without adaptation, because clicking on a long video and not swiping away from a Short are different behaviors. And a 2025 paper (Parotsidis and colleagues) describes how new Shorts are grouped into trends almost in real time, right after upload.

## No trick lasts

A 2026 paper (Wang and colleagues) reports that YouTube already uses automated agents to propose, test and launch changes to its own recommendation model. Tricks to "beat the algorithm" go stale fast. What stays is the goal: show videos that people watch and enjoy.

## What to do with this on your channel

- **Deliver on the promise right away.** Your title and thumbnail earn the click, but quick exits and "Not interested" count against you. Show in the first few seconds that the video is what the title said.
- **Work on retention, not just views.** Open the retention curve in YouTube Studio and cut the parts where people leave.
- **Think about satisfaction.** An ending that delivers what you promised is worth more than a hook that misleads.
- **Stick to one topic.** Since the system understands content, similar videos help each other find an audience. An off-topic video starts almost from zero.
- **Think in series.** A 2025 paper (Kumthekar and colleagues, "Never Miss an Episode") shows that YouTube identifies serialized content and recommends the episodes in the right order. Numbered parts and recurring series take advantage of that.
- **Treat Shorts and long videos as separate products.** In Shorts, the first second does the thumbnail's job.
- **Write for searchers.** In search, your title and description need to use the words people type, without misleading.

## Checklist before you publish

1. Do the title and thumbnail promise something the video delivers?
2. Do the first few seconds confirm that promise?
3. Is there a slow stretch you could cut?
4. Is the video on the same topic as the channel's previous ones?
5. Could it become a series or get a part 2?
6. Does the ending leave people satisfied, without feeling tricked?
7. Do the title and description use words someone would type into search?
`;export{e as default};