### Day 10: Git Basics & Github.com

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Github Intro](https://canvas.instructure.com/courses/1147990/files/50430142)
* [Github SSH](https://canvas.instructure.com/courses/1147990/files/50430140)
* [Github Branching](https://canvas.instructure.com/courses/1147990/files/50430141)
- - -
**Some Reference Sites**  

[Good Git flow Reference](https://www.atlassian.com/git/tutorials/comparing-workflows)  
[Merge VS Rebase](https://www.atlassian.com/git/articles/git-team-workflows-merge-or-rebase)  
[What is Fast Forwarding?](https://sandofsky.com/images/fast_forward.pdf)   
[Have Multiple Github Accounts?](http://everythingsysadmin.com/2017/01/two-github-accounts.html)  

- - -
Please take a look at the reference slides for more information. And practice! Create branches, push to github, create pull requests. Generally get a feel for how the git/github workflow works.  

- - -
**Typically our git workflow should be something like:**

* Create a feature/topic branch. This is a branch where you are adding your latest features.
* Pull in "upstream changes" using `> git pull --rebase` while you are working on your feature locally ONLY. The point here is to merge in new changes that might have been done by others in master.
* Once you have completed your feature, push your feature branch to github and do a pull request.
* This feature branch is merged into "master" using merge with the `--no-ff flag`. Meaning github does a merge without fast-forwarding. See the What is Fast Forwarding link above.

**When in doubt about rebasing, just use a standard merge to merge master into your branch and don't rebase**  

`> git pull origin master`