### Day 5: Terminal & Git Basics

**Lecture Slides** *(Must be logged into Canvas to see slides)*

* [Termianl Basics](https://canvas.instructure.com/courses/1147990/files/50430143)
* [Git Basics](https://canvas.instructure.com/courses/1147990/files/50430136)  
- - -
**Some Reference Sites**  

- - -
### Author Neal Stephenson famously put it, “In the Beginning was the Command Line.”

The advantage of using the command line is its power. You can run programs, write scripts to automate common tasks, and combine simple commands to handle difficult tasks - making it an important programming tool.  

![Commandline image](https://softcover.s3.amazonaws.com/636/learn_enough_command_line/images/figures/anatomy.png "Commandline image")

### What is the prompt?  
Every command line starts with some symbol or symbols designed to “prompt” you to action. The prompt usually ends with a dollar sign $, and is preceded by information that depends on the details of your system. For example, on some systems the prompt might look like this:

**Our first command:**

`$ echo hello`

One thing that can happen when using quotes is accidentally not matching them, as follows:  

`$ echo "hello, goodbye`

You can escape this state by hitting the keys Ctrl+C or simply by adding the closing qoute mark and hitting the enter key.

When using the command line, sometimes it’s convenient to be able to clean up by clearing the screen, which we can do with clear:  

`$ clear`

Similarly, when we are done with a terminal window (or tab) and are ready to exit, we can use the  exit command:  

`$ exit`

Below are some of the most commonly used commands, you should be really familiar with these in order to be efficient using the terminal.

<table class="tabular">
    <tbody>
      <tr class="bottom_border">
        <td class="align_left"><strong>Command</strong></td>
        <td class="align_left"><strong>Description</strong></td>
        <td class="align_left"><strong>Example</strong></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">&gt;</code></td>
        <td class="align_left">Redirect output to filename</td>
        <td class="align_left"><code>$ echo foo &gt; foo.txt</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">&gt;&gt;</code></td>
        <td class="align_left">Append output to filename</td>
        <td class="align_left"><code>$ echo bar &gt;&gt; foo.txt</code></td>
      </tr>
       <tr>
        <td class="align_left"><code class="tt">less &lt;file&gt;</code></td>
        <td class="align_left">View contents of file to screen, good for large files
        <br><a href="https://en.wikipedia.org/wiki/Less_(Unix)">less (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ less hello.txt</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">cat &lt;file&gt;</code></td>
        <td class="align_left">Print contents of file to screen 
        <br><a href="https://en.wikipedia.org/wiki/Cat_(Unix)">cat (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ cat hello.txt</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">ls</code></td>
        <td class="align_left">List directory or file</td>
        <td class="align_left"><code>$ ls hello.txt</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">ls -l</code></td>
        <td class="align_left">List long form
        <br><a href="https://en.wikipedia.org/wiki/Ls_(Unix)">ls (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ ls -l hello.txt</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">ls -rtl</code></td>
        <td class="align_left">Long by reverse modification time</td>
        <td class="align_left"><code>$ ls -rtl</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">ls -a</code></td>
        <td class="align_left">List all (including hidden)</td>
        <td class="align_left"><code>$ ls -a</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">touch &lt;file&gt;</code></td>
        <td class="align_left">Create an empty file
        <br><a href="https://en.wikipedia.org/wiki/Touch_(Unix)">touch (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ touch foo</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">mv &lt;old&gt; &lt;new&gt;</code></td>
        <td class="align_left">Rename (move) from old to new
        <br><a href="https://en.wikipedia.org/wiki/Mv_(Unix)">mv (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ mv foo bar</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">cp &lt;old&gt; &lt;new&gt;</code></td>
        <td class="align_left">Copy old to new
        <br><a href="https://en.wikipedia.org/wiki/Cp_(Unix)">cp (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ cp foo bar</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">rm &lt;file&gt;</code></td>
        <td class="align_left">Remove (delete) file
        <br><a href="https://en.wikipedia.org/wiki/Cat_(Unix)">rm (Wikipedia)</a>
        </td>
        <td class="align_left"><code>$ rm foo</code></td>
      </tr>
      <tr>
        <td class="align_left"><code class="tt">rm -f &lt;file&gt;</code></td>
        <td class="align_left">Force-remove file - **WARNING BE CAREFUL WITH THIS COMMAND, THERE IS NO TRASH CAN, IT'S IMMEDIATELY REMOVED.**</td>
        <td class="align_left"><code>$ rm -f bar</code></td>
      </tr>
    </tbody>
  </table>


- - -
## In Class Work  
